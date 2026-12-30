/*
  茶话会帖子卡片生成器
  ------------------------------------------------------------
  茶话会列表页和帖子详情页共用这里的 createPostCard()，保证两处卡片结构一致。
  - isDetail = false：列表里的帖子卡片，带“更多信息”和“点击卡片查看详情”
  - isDetail = true ：帖子详情页里的完整卡片，不限制内容高度
  卡片容器本身仍然使用 css/style.css 里的 .post-card 样式。
*/
(function () {
    'use strict';

    function escapeHTML(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[char];
        });
    }

    function renderBody(content) {
        return String(content)
            .split(/\n+/)
            .filter(function (line) {
                return line.trim() !== '';
            })
            .map(function (line) {
                return '<p>' + escapeHTML(line) + '</p>';
            })
            .join('');
    }

    function createPostCard(post, isDetail) {
        const imageHTML = post.image
            ? '<img class="tea-post-image" src="' + escapeHTML(post.image) + '" alt="帖子配图">'
            : '';
        const moreHTML = isDetail ? '' : '<span class="tea-post-more" aria-hidden="true"></span>';
        const footerHTML = isDetail
            ? ''
            : '<footer class="tea-post-footer"><span class="tea-post-hint">点击卡片查看详情</span></footer>';

        return `
            <article class="post-card tea-post-card${isDetail ? ' tea-post-detail' : ''}"
                data-post-id="${escapeHTML(post.id)}"
                ${isDetail ? '' : 'tabindex="0" role="button"'}>
                <header class="tea-post-head">
                    <img class="tea-avatar" src="${escapeHTML(post.avatar)}" alt="">
                    <div>
                        <div class="tea-author-line">
                            <strong>${escapeHTML(post.author)}</strong>
                            <span>${escapeHTML(post.meta)}</span>
                        </div>
                        <div class="tea-post-meta">
                            <span class="tea-tag">${escapeHTML(post.category)}</span>
                            <time>${escapeHTML(post.createdAt)}</time>
                        </div>
                    </div>
                </header>
                <h2 class="tea-post-title">${escapeHTML(post.title)}</h2>
                <div class="tea-post-preview">
                    <div class="tea-post-body">${renderBody(post.content)}${imageHTML}</div>
                    ${moreHTML}
                </div>
                ${footerHTML}
            </article>
        `;
    }

    window.createTeaPostCard = createPostCard;
}());
