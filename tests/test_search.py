import unittest

from hooks.search import ExcerptParser


def excerpt(html):
    parser = ExcerptParser()
    parser.feed(html)
    parser.close()
    return "".join(parser.data[0].text)


class SearchExcerptTests(unittest.TestCase):
    def test_table_keeps_empty_column_and_following_paragraph(self):
        html = (
            '<table><thead><tr><th>A</th><th>B</th></tr></thead>'
            '<tbody><tr><td></td><td><code>x</code></td></tr></tbody></table>'
            '<p>After</p>'
        )
        self.assertEqual(excerpt(html).replace("\u200b", ""), html)

    def test_math_keeps_delimiters_and_drops_attributes(self):
        html = (
            r'<p><span class="arithmatex">\(x &lt; y\)</span></p>'
            r'<div class="arithmatex">\[x^2\]</div>'
            '<span class="other">text</span>'
        )
        self.assertEqual(
            excerpt(html),
            r'<p><span>\(x &lt; y\)</span></p><div>\[x^2\]</div>text',
        )

    def test_search_exclusions_are_respected(self):
        self.assertEqual(excerpt('<p>OK</p><div data-search-exclude="true"><table>'
                                 '<tr><td>hidden</td></tr></table></div>'), '<p>OK</p>')
