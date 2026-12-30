/*
  茶话会数据接口（纯前端演示）
  ------------------------------------------------------------
  - 没有后端。帖子平时只放在浏览器当前标签页的 sessionStorage 中，
    用来支持“从茶话会列表跳转到独立帖子页”时还能读到刚发布的帖子。
  - 关闭标签页后 sessionStorage 会清空，下次打开恢复下方示例帖子。
  - 以后接后端时只改 TeaTalkApi 里的 getPosts / getPost / createPost，
    它们现在都返回 Promise，和以后 fetch 的用法一致。
*/
(function () {
    'use strict';

    /* ============================================================
       示例帖子：长帖子演示截断，短帖子演示完整显示
       ============================================================ */
    const samplePosts = [
        {
            id: 'sample-long',
            author: 'sunking',
            avatar: 'images/smile.jpg',
            meta: '1天前（已编辑）',
            category: '吹水闲聊',
            createdAt: '2026年12月30日 08:02',
            title: '普通动态',
            content: '开始web搭建，发动态或许可以参考一下这个卡片式\n\n最好能再加上投票功能+可以表示心情/求助的状态\n\n发动态的时候也可以弹出这样的小卡片，不用一个单独的页面',
            image: 'images/smile.jpg'
        },
        {
            id: 'sample-short',
            author: 'sunking',
            avatar: 'images/smile.jpg',
            meta: '刚刚（已编辑）',
            category: '吐槽黑泥',
            createdAt: '2026年12月30日 16:36',
            title: 'test',
            content: '测试一下',
            image: ''
        }
    ];

    // 只用于当前标签页跨页面传递帖子的本地存储键名
    const STORAGE_KEY = 'teatalkPostsSession';

    function copyPost(post) {
        return Object.assign({}, post);
    }

    function wait(ms) {
        return new Promise(function (resolve) {
            window.setTimeout(resolve, ms);
        });
    }

    function formatDate(date) {
        const pad = function (number) {
            return String(number).padStart(2, '0');
        };
        return date.getFullYear() + '年' + (date.getMonth() + 1) + '月' + date.getDate() + '日 ' +
            pad(date.getHours()) + ':' + pad(date.getMinutes());
    }

    function loadSavedPosts() {
        try {
            const raw = window.sessionStorage.getItem(STORAGE_KEY);
            if (!raw) return null;
            const list = JSON.parse(raw);
            return Array.isArray(list) ? list : null;
        } catch (error) {
            return null;
        }
    }

    let storedPosts = loadSavedPosts() || samplePosts.map(copyPost);

    function savePosts() {
        try {
            window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(storedPosts));
        } catch (error) {
            // 例如上传的图片太大，超出浏览器存储容量时：本次页面仍然能继续使用
            console.warn('帖子保存到本地存储失败：', error);
        }
    }

    /* ============================================================
       数据接口：以后接后端只改这里
       示例：
       getPosts:  () => fetch('/api/posts').then(res => res.json())
       getPost:   (id) => fetch('/api/posts/' + id).then(res => res.json())
       createPost: (post) => fetch('/api/posts', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(post)
       }).then(res => res.json())
       ============================================================ */
    const TeaTalkApi = {
        async getPosts() {
            await wait(80);
            return storedPosts.map(copyPost);
        },

        async getPost(postId) {
            await wait(40);
            const post = storedPosts.find(function (item) {
                return item.id === postId;
            });
            return post ? copyPost(post) : null;
        },

        async createPost(post) {
            await wait(120);
            const savedPost = Object.assign({}, post, {
                id: 'post-' + Date.now(),
                author: 'qw',
                avatar: 'logo/ml.jpg',
                meta: '刚刚',
                createdAt: formatDate(new Date())
            });
            storedPosts.unshift(savedPost);
            savePosts();
            return copyPost(savedPost);
        }
    };

    window.TeaTalkApi = TeaTalkApi;
}());
