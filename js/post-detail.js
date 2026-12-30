/*
  独立帖子详情页（post.html）
  ------------------------------------------------------------
  - 从地址栏读取 ?id=帖子id
  - 通过共享的 TeaTalkApi.getPost(id) 拿到帖子
  - 用共享的 createTeaPostCard(post, true) 显示完整帖子
  - 想接后端时只需要改 js/teatalk-data.js 里的 TeaTalkApi
*/
(function () {
    'use strict';

    const container = document.getElementById('post-page-detail');
    if (!container) return;

    const postId = new URLSearchParams(window.location.search).get('id');
    const TeaTalkApi = window.TeaTalkApi;
    const createPostCard = window.createTeaPostCard;

    if (!TeaTalkApi || !createPostCard) {
        container.innerHTML = '<p class="tea-empty">页面加载失败，请刷新重试。</p>';
        return;
    }

    async function init() {
        if (!postId) {
            container.innerHTML = '<p class="tea-empty">没有找到帖子编号，<a href="teatalk.html">返回茶话会</a>。</p>';
            return;
        }

        try {
            const post = await TeaTalkApi.getPost(postId);
            if (!post) {
                container.innerHTML = '<p class="tea-empty">这篇帖子不存在或已被删除，<a href="teatalk.html">返回茶话会</a>。</p>';
                return;
            }

            container.innerHTML = createPostCard(post, true);
            document.title = post.title + ' - 茶话会';
        } catch (error) {
            console.error(error);
            container.innerHTML = '<p class="tea-empty">帖子加载失败，请稍后再试。</p>';
        }
    }

    init();
}());
