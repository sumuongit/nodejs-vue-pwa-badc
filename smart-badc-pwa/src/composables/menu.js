import { ref } from 'vue';
import menuData from '../assets/menu.json'
export function useMenu() {
    const menu = ref(menuData);

    function getMenuItemByRoute(routeString) {
        return menu.value.find(item => item.route === routeString)
    }

    function getSubMenuItemByRoute(menuItemRoute, routeString) {
        const menuItem = getMenuItemByRoute(menuItemRoute)
        if(menuItem) {
            return menuItem.subMenus.find(item =>item.route === routeString);
        } 
    }
    return {
        menu,
        getMenuItemByRoute,
        getSubMenuItemByRoute
    }
}