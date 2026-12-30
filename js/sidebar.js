/*
  侧边栏交互（所有页面共用）
  负责：展开/收起侧边栏、展开/收起二级菜单、切换导航选中状态。
  想改外观去 css/sidebar.css；想改导航文字和链接去 js/layout.js。
*/
(function () {
    'use strict';

    const root = document.documentElement;
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;

    const groups = Array.from(sidebar.querySelectorAll('.sidebar-group'));
    const toggles = Array.from(document.querySelectorAll('[data-sidebar-toggle]'))
        .filter(function (toggle) {
            return !sidebar.contains(toggle);
        });

    const rootStyles = getComputedStyle(root);
    const widths = {
        collapsed: rootStyles.getPropertyValue('--sidebar-collapsed-width').trim() || '70px',
        expanded: rootStyles.getPropertyValue('--sidebar-expanded-width').trim() || '224px'
    };

    function isExpanded() {
        return sidebar.classList.contains('expanded');
    }

    /* 二级菜单只有在“侧边栏已展开 + 分组已打开”时才可聚焦、可点击 */
    function syncSubmenuState() {
        const expanded = isExpanded();

        groups.forEach(function (group) {
            const trigger = group.querySelector('.sidebar-group-toggle');
            const submenu = group.querySelector('.sidebar-submenu');
            const open = expanded && group.classList.contains('is-open');

            if (trigger) {
                trigger.setAttribute('aria-expanded', String(open));
            }

            if (submenu) {
                submenu.toggleAttribute('inert', !open);
                submenu.setAttribute('aria-hidden', String(!open));
            }
        });
    }

    function syncToggles() {
        const expanded = isExpanded();

        toggles.forEach(function (toggle) {
            const label = toggle.querySelector('[data-sidebar-toggle-label]');
            const expandedLabel = toggle.dataset.expandedLabel || '收起侧边栏';
            const collapsedLabel = toggle.dataset.collapsedLabel || '展开侧边栏';

            toggle.setAttribute('aria-expanded', String(expanded));

            if (label) {
                label.textContent = expanded ? expandedLabel : collapsedLabel;
            } else {
                toggle.setAttribute('aria-label', expanded ? expandedLabel : collapsedLabel);
            }
        });
    }

    function syncSidebar() {
        root.style.setProperty('--sidebar-width', isExpanded() ? widths.expanded : widths.collapsed);
        syncToggles();
        syncSubmenuState();
    }

    function setExpanded(expanded) {
        sidebar.classList.toggle('expanded', expanded);
        syncSidebar();
    }

    /* 点击顶部工具栏的开关：切换侧边栏展开/收起 */
    toggles.forEach(function (toggle) {
        toggle.addEventListener('click', function (event) {
            event.preventDefault();
            setExpanded(!isExpanded());
        });
    });

    /* 点击分组右侧的小箭头：展开/收起这一组的二级菜单 */
    groups.forEach(function (group) {
        const trigger = group.querySelector('.sidebar-group-toggle');
        if (!trigger) return;

        trigger.addEventListener('click', function () {
            if (!isExpanded()) return;

            group.classList.toggle('is-open');
            syncSubmenuState();
        });
    });

    /* 当前项高亮：二级菜单项和普通导航链接共用一套选中态 */
    const navLinks = Array.from(sidebar.querySelectorAll('a.sidebar-link, a.sidebar-sublink'));

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            if (link.getAttribute('href') === '#') {
                event.preventDefault();
            }

            sidebar.querySelectorAll('.is-active').forEach(function (item) {
                item.classList.remove('is-active');
                item.removeAttribute('aria-current');
            });
            sidebar.querySelectorAll('.has-active-child').forEach(function (group) {
                group.classList.remove('has-active-child');
            });

            link.classList.add('is-active');
            link.setAttribute('aria-current', 'page');

            const parentRow = link.closest('.sidebar-row');
            if (parentRow) {
                parentRow.classList.add('is-active');
            }

            const parentGroup = link.closest('.sidebar-group');
            if (parentGroup && link.classList.contains('sidebar-sublink')) {
                parentGroup.classList.add('has-active-child');
            }
        });
    });

    syncSidebar();
}());
