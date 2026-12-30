/*
  公共布局：侧边栏 + 顶部工具栏
  ------------------------------------------------------------
  所有页面都通过这个文件生成同一套导航，不需要在每个 HTML 里重复粘贴。
  想统一修改导航文字、链接、图标：改下面的 sidebarHTML。
  想统一修改顶部图标：改下面的 topbarHTML。
  样式（颜色、尺寸、动画）分别在 css/sidebar.css、css/topbar.css。

  【修改当前页高亮】
  每个 HTML 的 <body data-page="..."> 决定高亮哪一项：
    home       = index.html
    teatalk    = teatalk.html
    works / games / string = 以后对应的页面
    home-draft = home.html（还没正式作为首页时）
    sign / learn-js = 登录页、学习页（无高亮项）

  【以后把 home.html 当作首页】
  1. 把下面的 HOME_LINK 改成 "home.html"；
  2. 打开 home.html，把 <body data-page="home-draft"> 改成 data-page="home"。
*/
(function () {
    'use strict';

    // 当前首页地址。改这一处，所有页面的 Logo 和“首页”入口都会跟着变。
    const HOME_LINK = 'home.html';

    // 读取当前页面标识，用来自动高亮侧边栏。
    const page = document.body.dataset.page || '';
    const isHome = page === 'home';
    const isTeatalk = page === 'teatalk';
    const isWorks = page === 'works';
    const isGames = page === 'games';
    const isString = page === 'string';

    // 小工具：当前项返回高亮类名 / aria-current，其余返回空字符串。
    const activeClass = (on) => (on ? ' is-active' : '');
    const currentAttr = (on) => (on ? ' aria-current="page"' : '');

    /* ============================================================
       侧边栏内容
       - 普通入口：a.sidebar-link
       - 可展开入口：li.sidebar-group > .sidebar-row + .sidebar-submenu
         （图标+文字是主链接，右侧箭头按钮负责展开二级菜单）
       ============================================================ */
    const sidebarHTML = `
        <div class="sidebar-logo">
            <a class="sidebar-logo-link" href="${HOME_LINK}" aria-label="返回首页" title="返回首页">
                <img src="logo/ml.jpg" alt="Logo">
            </a>
        </div>

        <ul class="sidebar-links">
            <!-- 首页 -->
            <li class="sidebar-item">
                <a class="sidebar-link${activeClass(isHome)}" href="${HOME_LINK}"${currentAttr(isHome)}>
                    <svg class="sidebar-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                    <span class="sidebar-title">首页</span>
                </a>
            </li>

            <!-- 茶话会（带二级菜单） -->
            <li class="sidebar-item sidebar-group${isTeatalk ? ' is-open' : ''}">
                <div class="sidebar-row${activeClass(isTeatalk)}">
                    <a class="sidebar-link sidebar-parent-link${activeClass(isTeatalk)}" href="teatalk.html"${currentAttr(isTeatalk)}>
                        <svg class="sidebar-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/></svg>
                        <span class="sidebar-title">茶话会</span>
                    </a>
                    <button class="sidebar-disclosure sidebar-group-toggle" type="button"
                        aria-expanded="false" aria-controls="group-teatalk-menu" aria-label="茶话会二级菜单">
                        <svg class="sidebar-chevron" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                </div>
                <div class="sidebar-submenu" id="group-teatalk-menu" aria-hidden="true" inert>
                    <ul class="sidebar-subnav">
                        <li><a class="sidebar-sublink" href="#">吐槽黑泥</a></li>
                        <li><a class="sidebar-sublink" href="#">吹水闲聊</a></li>
                        <li><a class="sidebar-sublink" href="#">游戏讨论</a></li>
                        <li><a class="sidebar-sublink" href="#">书漫音声</a></li>
                        <li><a class="sidebar-sublink" href="#">长文解析</a></li>
                        <li><a class="sidebar-sublink" href="#">创作相关</a></li>
                    </ul>
                </div>
            </li>

            <!-- 作品区（带二级菜单；独立页面建好后，把 href="#" 换成页面地址） -->
            <li class="sidebar-item sidebar-group${isWorks ? ' is-open' : ''}">
                <div class="sidebar-row${activeClass(isWorks)}">
                    <a class="sidebar-link sidebar-parent-link${activeClass(isWorks)}" href="#"${currentAttr(isWorks)}>
                        <svg class="sidebar-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18"/><path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z"/><path d="m3 3 6.586 6.586"/><circle cx="11" cy="11" r="2"/></svg>
                        <span class="sidebar-title">作品区</span>
                    </a>
                    <button class="sidebar-disclosure sidebar-group-toggle" type="button"
                        aria-expanded="false" aria-controls="group-works-menu" aria-label="作品区二级菜单">
                        <svg class="sidebar-chevron" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                </div>
                <div class="sidebar-submenu" id="group-works-menu" aria-hidden="true" inert>
                    <ul class="sidebar-subnav">
                        <li><a class="sidebar-sublink" href="#">关注推荐</a></li>
                        <li><a class="sidebar-sublink" href="#">IP分区</a></li>
                        <li><a class="sidebar-sublink" href="#">小说文章</a></li>
                        <li><a class="sidebar-sublink" href="#">插画漫画</a></li>
                        <li><a class="sidebar-sublink" href="#">网页互动</a></li>
                        <li><a class="sidebar-sublink" href="#">企划活动</a></li>
                    </ul>
                </div>
            </li>

            <!-- 游戏库（普通入口，没有二级菜单） -->
            <li class="sidebar-item">
                <a class="sidebar-link${activeClass(isGames)}" href="#"${currentAttr(isGames)}>
                    <svg class="sidebar-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"/></svg>
                    <span class="sidebar-title">游戏库</span>
                </a>
            </li>

            <!-- 串一串（普通入口，没有二级菜单） -->
            <li class="sidebar-item">
                <a class="sidebar-link${activeClass(isString)}" href="#"${currentAttr(isString)}>
                    <svg class="sidebar-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                    <span class="sidebar-title">串一串</span>
                </a>
            </li>
        </ul>
    `;

    /* ============================================================
       顶部工具栏内容
       - 左侧：侧边栏开关
       - 右侧：发布 / 搜索 / 骰子 / 页面 / 通知 / 个人中心
       发布图标点击后展开下拉菜单（菜单样式在 css/topbar.css）。
       搜索图标点击后展开搜索框（纯 CSS 实现，样式在 css/topbar.css）。
       其余图标目前是占位链接（href="#"），做好功能后替换链接即可。
       ============================================================ */
    const topbarHTML = `
        <div class="topbar-left">
            <ul class="topbar-links">
                <li>
                    <button class="topbar-toggle" type="button" data-sidebar-toggle
                        aria-controls="sidebar" aria-expanded="false" aria-label="展开侧边栏"
                        data-collapsed-label="展开侧边栏" data-expanded-label="收起侧边栏">
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>
                    </button>
                </li>
            </ul>
        </div>

        <div class="topbar-right">
            <ul class="topbar-links">
                <!-- 发布：顶部入口使用全局 button 样式（铅笔图标 + “发布”文字），点击展开下拉菜单；
                     菜单里的选项是普通链接，不再套用 button 样式，以后功能可以接到 data-publish-type 上 -->
                <li class="topbar-publish">
                    <button class="topbar-publish-toggle" type="button" aria-haspopup="true"
                        aria-expanded="false" aria-controls="publish-menu" aria-label="发布" title="发布">
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
                        <span>发布</span>
                        <!-- 下拉提示箭头：收起时朝下，展开时旋转朝上 -->
                        <svg class="publish-chevron" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </button>
                    <div class="publish-menu" id="publish-menu" role="menu" aria-hidden="true">
                        <p class="publish-menu-title">发布话题</p>
                        <a class="publish-menu-item" href="#" role="menuitem" data-publish-type="topic">
                            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
                            <span>帖子</span>
                        </a>
                        <a class="publish-menu-item" href="#" role="menuitem" data-publish-type="topic">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-text preview-icon"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                            <span>文章</span>
                        </a>

                        <p class="publish-menu-title">发布作品</p>
                        <a class="publish-menu-item" href="#" role="menuitem" data-publish-type="article">
                            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>
                            <span>文章小说</span>
                        </a>
                        <a class="publish-menu-item" href="#" role="menuitem" data-publish-type="image">
                            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                            <span>图片</span>
                        </a>
                        <a class="publish-menu-item" href="#" role="menuitem" data-publish-type="text-story">
                            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M13 8H7"/><path d="M17 12H7"/></svg>
                            <span>文字互动小说</span>
                        </a>
                        <a class="publish-menu-item" href="#" role="menuitem" data-publish-type="visual-novel">
                            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m20 13-2.5-2.5L11 17"/><circle cx="9" cy="9.5" r="1"/></svg>
                            <span>视觉小说</span>
                        </a>

                        <p class="publish-menu-title">发布档案条目</p>
                        <a class="publish-menu-item" href="#" role="menuitem" data-publish-type="archive">
                            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>
                            <span>新建档案条目</span>
                        </a>
                    </div>
                </li>

                <!-- 搜索：隐藏的 checkbox 记录开/关；勾选后整个 .topbar-search 变成搜索框，
                     放大镜图标在框内左侧，输入框在中间，“搜索”按钮在右侧。 -->
                <li class="topbar-search">
                    <input class="topbar-search-toggle" type="checkbox" id="topbar-search-toggle"
                        aria-label="展开搜索框">
                    <label class="topbar-search-button" for="topbar-search-toggle" title="搜索">
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>
                    </label>
                    <div class="topbar-search-box">
                        <input class="topbar-search-input" type="search" placeholder="搜索"
                            aria-label="搜索内容" autocomplete="off">
                        <button class="topbar-search-submit" type="button">搜索</button>
                    </div>
                </li>
                <li>
                    <a href="#" aria-label="随机" title="随机">
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"/><path d="M6 18h.01"/><path d="M10 14h.01"/><path d="M15 6h.01"/><path d="M18 9h.01"/></svg>
                    </a>
                </li>
                <li>
                    <a href="#" aria-label="页面" title="页面">
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v4"/><path d="M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1z"/><path d="M6 12a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1-1h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1"/></svg>
                    </a>
                </li>
                <li>
                    <a href="#" aria-label="通知" title="通知">
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg>
                    </a>
                </li>
                <li>
                    <a href="#" aria-label="个人中心" title="个人中心">
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 21a6 6 0 0 0-12 0"/><circle cx="12" cy="11" r="4"/><rect width="18" height="18" x="3" y="3" rx="2"/></svg>
                    </a>
                </li>
            </ul>
        </div>
    `;

    // 把上面两份内容放进当前页面的占位元素中。
    const sidebarHost = document.querySelector('[data-layout="sidebar"]');
    const topbarHost = document.querySelector('[data-layout="topbar"]');

    if (sidebarHost) sidebarHost.innerHTML = sidebarHTML;
    if (topbarHost) topbarHost.innerHTML = topbarHTML;

    /* 发布下拉菜单：点击图标开关菜单，点菜单项、点外面或按 Esc 都会关闭。
       菜单项上的 data-publish-type 可以在以后接自己的发布功能时使用。 */
    const publish = topbarHost ? topbarHost.querySelector('.topbar-publish') : null;

    if (publish) {
        const publishToggle = publish.querySelector('.topbar-publish-toggle');
        const publishMenu = publish.querySelector('.publish-menu');
        const publishItems = publish.querySelectorAll('.publish-menu-item');

        function closePublishMenu() {
            publish.classList.remove('is-open');
            publishToggle.setAttribute('aria-expanded', 'false');
            publishMenu.setAttribute('aria-hidden', 'true');
        }

        publishToggle.addEventListener('click', function (event) {
            event.stopPropagation();   // 不让“点外面关闭”的监听马上把刚打开的菜单关掉
            const willOpen = !publish.classList.contains('is-open');

            publish.classList.toggle('is-open', willOpen);
            publishToggle.setAttribute('aria-expanded', String(willOpen));
            publishMenu.setAttribute('aria-hidden', String(!willOpen));
        });

        publishItems.forEach(function (item) {
            item.addEventListener('click', function (event) {
                event.preventDefault();   // 目前链接是占位，先阻止跳页，只关闭菜单
                const publishType = item.dataset.publishType;
                closePublishMenu();
                // 派发事件给页面自己的脚本，例如茶话会监听“topic”打开发帖面板
                document.dispatchEvent(new CustomEvent('publish-select', {
                    detail: { type: publishType }
                }));
            });
        });

        document.addEventListener('click', function (event) {
            if (!publish.contains(event.target)) closePublishMenu();
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') closePublishMenu();
        });
    }
}());
