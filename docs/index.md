---
title: Home
hide:
    - content.code
    - date
    - toc
    - title
    - navigation
home: true
statistics: true
---

<link rel="stylesheet" href="css/index.css">

<div class="hero-section">
    <div class="hero-text">
        <h1 class="hero-title">Hi! _(:ɜ⌋∠)_</h1>
        <p class="hero-desc">
            这里是 <strong>时度度 (TimeDegree)</strong> 的笔记本。<br>
            用于存放 <a href="cs/">CS</a>、<a href="math/">Math</a> 和 <a href="ctf/">CTF</a> 相关的专业笔记，与 <a href="https://blog.timedegree.cc">博客</a> 区分开来。
        </p>
        <div class="hero-actions">
            <a href="https://blog.timedegree.cc/about" class="md-button md-button--primary">关于我</a>
            <a href="https://github.com/timedegree" class="md-button">GitHub</a>
        </div>
    </div>
    <div class="hero-image">
        <img src="assets/logo-Hymmn0s.png" alt="TimeDegree Logo">
    </div>
</div>

<div class="dashboard-grid">
    <a href="trajectory" class="feature-card">
        <div class="card-icon">
            <span class="twemoji">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 20a8 8 0 0 0 8-8 8 8 0 0 0-8-8 8 8 0 0 0-8 8 8 8 0 0 0 8 8m0-18a10 10 0 0 1 10 10 10 10 0 0 1-10 10C6.47 22 2 17.5 2 12S6.5 2 12 2m.5 5v5.25l4.5 2.67-.75 1.23L11 13V7h1.5Z"/></svg>
            </span>
        </div>
        <div class="card-title">轨迹</div>
        <div class="card-desc">
            查看更新记录、个人足迹与战绩。
        </div>
    </a>

    <a href="links" class="feature-card">
        <div class="card-icon">
            <span class="twemoji">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M10.59 13.41c.41.39.41 1.03 0 1.42-.39.39-1.03.39-1.42 0a5.003 5.003 0 0 1 0-7.07l3.54-3.54a5.003 5.003 0 0 1 7.07 0 5.003 5.003 0 0 1 0 7.07l-1.49 1.49c.01-.82-.12-1.64-.4-2.42l.47-.48a2.982 2.982 0 0 0 0-4.24 2.982 2.982 0 0 0-4.24 0l-3.53 3.53a2.982 2.982 0 0 0 0 4.24m2.82-4.24c.39-.39 1.03-.39 1.42 0a5.003 5.003 0 0 1 0 7.07l-3.54 3.54a5.003 5.003 0 0 1-7.07 0 5.003 5.003 0 0 1 0-7.07l1.49-1.49c-.01.82.12 1.64.4 2.42l-.47.48a2.982 2.982 0 0 0 0 4.24 2.982 2.982 0 0 0 4.24 0l3.53-3.53a2.982 2.982 0 0 0 0-4.24.973.973 0 0 1 0-1.42Z"/></svg>
            </span>
        </div>
        <div class="card-title">朋友们！</div>
        <div class="card-desc">
            友情链接、致谢以及那些有趣的人。
        </div>
    </a>

    <button type="button" class="feature-card stat-card" id="stat-card" aria-expanded="false">
        <div class="card-front">
            <div class="card-icon">
                <span class="twemoji">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22 21H2V3h2v16h18v2M10 17l-5-5 5-5v10m4 0V7l5 5-5 5Z"/></svg>
                </span>
            </div>
            <div class="card-title">站点统计</div>
            <div class="card-desc">
                点击查看本站的文章数、代码行数及运行时间。
            </div>
        </div>
        <div class="card-stats">
            <div class="stats-grid">
                <div class="stat">
                    <div class="stat-label"><svg aria-hidden="true" class="stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z"/></svg>页面数</div>
                    <div class="stat-num">{{pages}}</div>
                </div>
                <div class="stat">
                    <div class="stat-label"><svg aria-hidden="true" class="stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20.06 18a4 4 0 0 1-.2-.89c-.67.7-1.48 1.05-2.41 1.05-.83 0-1.52-.24-2.05-.71-.53-.45-.8-1.06-.8-1.79 0-.88.33-1.56 1-2.05s1.61-.73 2.83-.73h1.4v-.64q0-.735-.45-1.17c-.3-.29-.75-.43-1.33-.43-.52 0-.95.12-1.3.36-.35.25-.52.54-.52.89h-1.46c0-.43.15-.84.45-1.24.28-.4.71-.71 1.22-.94.51-.21 1.06-.35 1.69-.35.98 0 1.74.24 2.29.73s.84 1.16.86 2.02V16c0 .8.1 1.42.3 1.88V18zm-2.4-1.12c.45 0 .88-.11 1.29-.32.4-.21.7-.49.88-.83v-1.57H18.7c-1.77 0-2.66.47-2.66 1.41 0 .43.15.73.46.96.3.23.68.35 1.16.35m-12.2-3.17h4.07L7.5 8.29zM6.64 6h1.72l4.71 12h-1.93l-.97-2.57H4.82L3.86 18H1.93z"/></svg>总字数</div>
                    <div class="stat-num">{{words}}</div>
                </div>
                <div class="stat">
                    <div class="stat-label"><svg aria-hidden="true" class="stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="m14.6 16.6 4.6-4.6-4.6-4.6L16 6l6 6-6 6zm-5.2 0L4.8 12l4.6-4.6L8 6l-6 6 6 6z"/></svg>代码行</div>
                    <div class="stat-num">{{codes}}</div>
                </div>
                <div class="stat-uptime"><svg aria-hidden="true" class="stat-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 20a8 8 0 0 0 8-8 8 8 0 0 0-8-8 8 8 0 0 0-8 8 8 8 0 0 0 8 8m0-18a10 10 0 0 1 10 10 10 10 0 0 1-10 10C6.47 22 2 17.5 2 12A10 10 0 0 1 12 2m.5 5v5.25l4.5 2.67-.75 1.23L11 13V7z"/></svg>已运行<span class="stat-time" id="web-time"></span></div>
            </div>
        </div>
    </button>
</div>

<script>
function updateTime() {
    var date = new Date();
    var now = date.getTime();
    var startDate = new Date("2022/08/22 13:07:15");
    var start = startDate.getTime();
    var diff = now - start;
    var y, d, h, m;
    y = Math.floor(diff / (365 * 24 * 3600 * 1000));
    diff -= y * 365 * 24 * 3600 * 1000;
    d = Math.floor(diff / (24 * 3600 * 1000));
    h = Math.floor(diff / (3600 * 1000) % 24);
    m = Math.floor(diff / (60 * 1000) % 60);
    if (y == 0) {
        document.getElementById("web-time").innerHTML = d + "<span class=\"heti-spacing\"> </span>天<span class=\"heti-spacing\"> </span>" + h + "<span class=\"heti-spacing\"> </span>小时<span class=\"heti-spacing\"> </span>" + m + "<span class=\"heti-spacing\"> </span>分钟";
    } else {
        document.getElementById("web-time").innerHTML = y + "<span class=\"heti-spacing\"> </span>年<span class=\"heti-spacing\"> </span>" + d + "<span class=\"heti-spacing\"> </span>天<span class=\"heti-spacing\"> </span>" + h + "<span class=\"heti-spacing\"> </span>小时<span class=\"heti-spacing\"> </span>" + m + "<span class=\"heti-spacing\"> </span>分钟";
    }
    setTimeout(updateTime, 1000 * 60);
}
updateTime();

document.getElementById("stat-card").addEventListener("click", function () {
    var open = this.classList.toggle("is-open");
    this.setAttribute("aria-expanded", open ? "true" : "false");
});
</script>
