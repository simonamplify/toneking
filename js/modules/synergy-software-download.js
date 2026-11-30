export function synergySoftwareDownload() {
    // Synergy Editor Download link updater (handles <a> tags, Divi Module Links, and et_link_options_data)
    function setupSynergyDownload(selector, url) {
        var elements = document.querySelectorAll(selector);
        if (!elements.length) {
            return;
        }

        elements.forEach(function (el) {
            // 1. Update all inner <a> tags (for hover previews, right-clicks, etc.)
            var innerLinks = el.querySelectorAll('a');
            innerLinks.forEach(function (link) {
                link.href = url;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
            });

            // 2. Update Divi's internal module link data object if present
            if (
                window.et_link_options_data &&
                Array.isArray(window.et_link_options_data)
            ) {
                window.et_link_options_data.forEach(function (item) {
                    if (el.classList.contains(item.class)) {
                        item.url = url;
                        item.target = '_blank';
                    }
                });
            }

            // 3. Update data-et-href attribute on the module
            el.setAttribute('data-et-href', url);

            // 4. Capture click in the capturing phase (true) so it fires BEFORE Divi's event listener
            el.addEventListener(
                'click',
                function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (e.stopImmediatePropagation) {
                        e.stopImmediatePropagation();
                    }
                    window.open(url, '_blank', 'noopener,noreferrer');
                },
                true,
            );
        });
    }

    setupSynergyDownload(
        '.syn-download-win',
        'https://download.synergyamps.com/editor/latest/windows',
    );
    setupSynergyDownload(
        '.syn-download-mac',
        'https://download.synergyamps.com/editor/latest/macos',
    );
}
