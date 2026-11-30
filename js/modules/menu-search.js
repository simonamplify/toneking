export function menuSearch() {
    (function ($) {
        $(document).ready(function () {
            // Menu Search
            $.fn.extend({
                toggleText: function (a, b) {
                    return this.text(this.text() == b ? a : b);
                },
            });

            var msb = null;
            var msb = document.querySelectorAll('.menuSearchBtn');
            if (msb !== null && msb !== '') {
                for (var i = 0; i < msb.length; i++) {
                    msb[i].addEventListener('click', function (event) {
                        $('.menuSearch').slideToggle();
                        $('.menuSearch').toggleClass('focus');
                        $('.menuSearch.focus .dgwt-wcas-search-input').focus();
                        var msbi = this.querySelector('.material-icons');
                        if (msbi.innerHTML === 'search') {
                            msbi.innerHTML = 'search_off';
                        } else {
                            msbi.innerHTML = 'search';
                        }
                        event.preventDefault();
                        return false;
                    });
                }
            }
        });
    })(jQuery);
}
