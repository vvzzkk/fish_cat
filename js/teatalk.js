/*
  茶话会：前端发帖演示（列表页）
  ------------------------------------------------------------
  - 发帖入口只来自顶部“发布 → 发起话题”。
  - 点击列表里的帖子会跳转到独立页面 post.html?id=帖子id，不再使用弹窗。
  - 数据接口在 js/teatalk-data.js；卡片生成在 js/teatalk-card.js。
  - 页面样式在 css/teatalk.css；卡片基础外观仍来自 css/style.css 的 .post-card。
*/
(function () {
    'use strict';

    const TeaTalkApi = window.TeaTalkApi;
    const createPostCard = window.createTeaPostCard;

    if (!TeaTalkApi || !createPostCard) {
        console.error('茶话会初始化失败：请确认先加载 teatalk-data.js 和 teatalk-card.js');
        return;
    }

    const feed = document.getElementById('post-feed');
    if (!feed) return;

    const composeModal = document.getElementById('compose-modal');
    const composeForm = document.getElementById('compose-form');
    const composeMessage = document.getElementById('compose-message');
    const composePreview = document.getElementById('compose-image-preview');
    const titleInput = document.getElementById('post-title');
    const categorySelect = document.getElementById('post-category');
    const contentInput = document.getElementById('post-content');
    const imageInput = document.getElementById('post-image');
    const submitButton = document.getElementById('submit-post');

    let pagePosts = [];

    /* ============================================================
       1. 判断哪些帖子在列表里被截断
       内容超过 CSS 里的 --tea-preview-max-height 时，
       给卡片加 .is-truncated，显示渐隐和“更多信息”。
       ============================================================ */
    function setupTruncation() {
        feed.querySelectorAll('.tea-post-card').forEach(function (card) {
            const preview = card.querySelector('.tea-post-preview');
            if (!preview) return;

            card.classList.remove('is-truncated');

            function checkTruncated() {
                const isTruncated = preview.scrollHeight > preview.clientHeight + 1;
                card.classList.toggle('is-truncated', isTruncated);
            }

            checkTruncated();
            window.requestAnimationFrame(checkTruncated);

            // 图片加载完成后高度会变化，需要再判断一次
            preview.querySelectorAll('img').forEach(function (image) {
                if (image.complete) {
                    checkTruncated();
                } else {
                    image.addEventListener('load', checkTruncated, { once: true });
                }
            });
        });
    }

    function renderFeed() {
        if (pagePosts.length === 0) {
            feed.innerHTML = '<p class="tea-empty">还没有帖子，从顶部“发布 → 发起话题”写第一条吧。</p>';
            return;
        }

        feed.innerHTML = pagePosts.map(function (post) {
            return createPostCard(post, false);
        }).join('');

        setupTruncation();
    }

    /* ============================================================
       2. 发帖面板
       ============================================================ */
    function resetComposeForm() {
        composeForm.reset();
        composeMessage.textContent = '';
        composePreview.hidden = true;
        composePreview.removeAttribute('src');
    }

    // 打开发帖弹窗时锁住背后页面滚动，避免出现两根滚动条
    function updateModalScrollLock() {
        document.body.classList.toggle('tea-modal-open', !composeModal.hidden);
    }

    function openCompose() {
        resetComposeForm();
        composeModal.hidden = false;
        updateModalScrollLock();
        titleInput.focus();
    }

    function closeCompose() {
        composeModal.hidden = true;
        resetComposeForm();
        updateModalScrollLock();
    }

    function readImageFile(file) {
        return new Promise(function (resolve, reject) {
            const reader = new FileReader();
            reader.onload = function () {
                resolve(reader.result);
            };
            reader.onerror = function () {
                reject(reader.error);
            };
            reader.readAsDataURL(file);
        });
    }

    // 选图片后先在前端预览
    imageInput.addEventListener('change', function () {
        const file = imageInput.files[0];
        if (!file) {
            composePreview.hidden = true;
            composePreview.removeAttribute('src');
            return;
        }

        const reader = new FileReader();
        reader.onload = function () {
            composePreview.src = reader.result;
            composePreview.hidden = false;
        };
        reader.readAsDataURL(file);
    });

    composeForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        composeMessage.textContent = '';

        if (!composeForm.reportValidity()) return;

        const title = titleInput.value.trim();
        const content = contentInput.value.trim();
        if (!title || !content) {
            composeMessage.textContent = '标题和正文都不能为空。';
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = '发布中...';

        try {
            let image = '';
            if (imageInput.files[0]) {
                image = await readImageFile(imageInput.files[0]);
            }

            const newPost = await TeaTalkApi.createPost({
                title: title,
                category: categorySelect.value,
                content: content,
                image: image
            });

            pagePosts.unshift(newPost);
            renderFeed();
            closeCompose();

            const firstCard = feed.querySelector('.tea-post-card');
            if (firstCard) firstCard.focus({ preventScroll: true });
        } catch (error) {
            console.error(error);
            composeMessage.textContent = '发布失败，请稍后再试。';
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = '发布帖子';
        }
    });

    /* ============================================================
       3. 点击帖子：进入独立的帖子详情页
       ============================================================ */
    function openPostPage(postId) {
        window.location.href = 'post.html?id=' + encodeURIComponent(postId);
    }

    /* ============================================================
       4. 事件绑定
       ============================================================ */
    document.querySelectorAll('[data-close-compose]').forEach(function (button) {
        button.addEventListener('click', closeCompose);
    });

    // 点遮罩的灰色背景也能关闭发帖面板
    composeModal.addEventListener('click', function (event) {
        if (event.target === composeModal) closeCompose();
    });

    // 按 Esc 关闭发帖面板
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !composeModal.hidden) {
            closeCompose();
        }
    });

    // 点击列表里的帖子卡片（或键盘 Enter / 空格）进入帖子页面
    feed.addEventListener('click', function (event) {
        const card = event.target.closest('.tea-post-card');
        if (card) openPostPage(card.dataset.postId);
    });

    feed.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const card = event.target.closest('.tea-post-card');
        if (!card) return;
        event.preventDefault();
        openPostPage(card.dataset.postId);
    });

    // 顶部“发布”菜单里的“发起话题”会派发这个事件，茶话会页面接收后打开发帖面板
    document.addEventListener('publish-select', function (event) {
        if (event.detail && event.detail.type === 'topic') {
            openCompose();
        }
    });

    /* ============================================================
       5. 启动：从数据接口对象拿到帖子，再渲染列表
       以后把数据换成后端返回时，页面代码不用改
       ============================================================ */
    async function init() {
        pagePosts = await TeaTalkApi.getPosts();
        renderFeed();
    }

    init();
}());
