import * as SwiftUI from 'SwiftUI';

/**
 * A container for views that you present as menu items in a context menu.
 */
export class ContextMenu<MenuItems>{
    /**
     * @paramLabel menuItems
     */
    constructor<MenuItems>(menuItems: (param0: void)=> MenuItems);
}