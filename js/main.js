import { menu } from './modules/menu.min.js';
import { menuSearch } from './modules/menu-search.min.js';
import { artistsFilter } from './modules/artists-filter.min.js';
import { cartButton } from './modules/cart-button.min.js';
import { dropDownMenu } from './modules/dropdown-menu.min.js';
import { blogLoad } from './modules/blog-load.min.js';
import { synergySoftwareDownload } from './modules/synergy-software-download.min.js';

document.addEventListener('DOMContentLoaded', () => {
    /* Mobile menu */
    menu();
    /* Menu search */
    menuSearch();
    /* Artists filter */
    artistsFilter();
    /* Cart button */
    cartButton();
    /* Dropdown menu */
    dropDownMenu();
    /* Blog Load */
    blogLoad();
    /* Synergy Software Download */
    synergySoftwareDownload();
});
