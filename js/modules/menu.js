export function menu() {
    (function ($) {
        $(document).ready(function () {
            let collapseMenu = document.querySelector('.et_mobile_menu');
            if (collapseMenu) {
                function setup_collapsible_submenus() {
                    let $menu = $('.et_mobile_menu'),
                        top_level_link =
                            '.et_mobile_menu .menu-item-has-children > a';
                    $menu.find('a').each(function () {
                        $(this).off('click');
                        if ($(this).is(top_level_link)) {
                            $(this).attr('href', '#');
                        }
                        if (!$(this).siblings('.sub-menu').length) {
                            $(this).on('click', function (event) {
                                $(this).parents('.mobile_nav').trigger('click');
                            });
                        } else {
                            $(this).on('click', function (event) {
                                event.preventDefault();
                                $(this).parent().toggleClass('visible');
                            });
                        }
                    });
                }
                setTimeout(function () {
                    setup_collapsible_submenus();
                }, 700);
            }
            /* Add Tag Line */
            $('#main-header .et_menu_container').append(
                '<h5 class="headerTagline">TONE YOU CAN FEEL<span class="tealFont">.</span></h5>',
            );
            /* Create no menu class */
            if ($('.noMenu').length) {
                $('body').addClass('noMenuBar');
            }
        });
    })(jQuery);
}
