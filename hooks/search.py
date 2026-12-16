"""Keep structured excerpts while using Material's tokenizer and ranking."""

from material.plugins.search.plugin import Parser, SearchIndex
from mkdocs.plugins import event_priority


class ExcerptParser(Parser):
    def __init__(self):
        super().__init__()
        self.keep.update({"table", "thead", "tbody", "tr", "th", "td", "strong", "em"})

    def handle_starttag(self, tag, attrs):
        # Only retain spans and divs around math, never their attributes.
        math = tag in {"span", "div"} and "arithmatex" in (dict(attrs).get("class") or "").split()
        if math:
            self.keep.add(tag)
        super().handle_starttag(tag, attrs)
        if math:
            self.keep.remove(tag)
        if tag in {"td", "th"}:
            # Material removes empty elements, which would shift later columns.
            self.handle_data("\u200b")

    def handle_endtag(self, tag):
        math = (tag in {"span", "div"} and self.context and self.context[-1] == tag
                and "arithmatex" in (self.context[-1].attrs.get("class") or "").split())
        if math:
            self.keep.add(tag)
        super().handle_endtag(tag)
        if math:
            self.keep.remove(tag)


class NotebookIndex(SearchIndex):
    def add_entry_from_context(self, page):
        if (page.meta.get("search") or {}).get("exclude"):
            return

        # Material drops table boundaries by default. Keep the whole table as
        # one searchable block so the browser can show headers with matched rows.
        parser = ExcerptParser()
        parser.feed(page.content)
        parser.close()
        for section in parser.data:
            if not section.is_excluded():
                self.create_entry_for_section(section, page.toc, page.url, page)


@event_priority(-50)
def on_config(config):
    search = config.plugins["material/search"]
    if search.config.enabled:
        search.search_index = NotebookIndex(**search.config)
