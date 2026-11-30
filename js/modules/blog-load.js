// Vanilla JS Load More for Blog Grid
// Requirements:
// - Desktop: show 3 at start, load 3 more each click
// - Tablet/mobile: show 4 at start, load 4 more each click
// - All articles present in DOM, only visibility toggled

export function blogLoad() {
    const container = document.querySelector(
        '.et_pb_ajax_pagination_container',
    );

    if (!container) return;

    const articles = Array.from(
        container.querySelectorAll('article.et_pb_post'),
    );
    const loadMoreBtn = document.getElementById('load-more');

    if (!loadMoreBtn) return;

    // Hide button if no articles
    if (!articles.length) {
        loadMoreBtn.style.display = 'none';
        return;
    }

    function getBatchSize() {
        // Tablet and below: 4, Desktop: 3
        return window.matchMedia('(max-width: 980px)').matches ? 4 : 6;
    }

    let visibleCount = getBatchSize();

    function updateVisibility() {
        articles.forEach((article, i) => {
            article.style.display = i < visibleCount ? '' : 'none';
        });
        if (visibleCount >= articles.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = '';
        }
    }

    // Initial state
    updateVisibility();

    loadMoreBtn.addEventListener('click', function (e) {
        e.preventDefault();
        visibleCount += getBatchSize();
        updateVisibility();
    });

    // Responsive: reset on resize
    let lastBatch = getBatchSize();
    window.addEventListener('resize', function () {
        const batch = getBatchSize();
        if (batch !== lastBatch) {
            lastBatch = batch;
            visibleCount = batch;
            updateVisibility();
        }
    });
}
