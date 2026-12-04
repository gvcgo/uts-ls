import * as SwiftUI from 'SwiftUI';

/**
 * A menu style that displays a borderless button that toggles the display of
 
the menu’s contents when pressed.
 */
export class BorderlessButtonMenuStyle{
    /**
     * Creates a borderless button menu style, specifying whether to show a
 
visual menu indicator.
     */
    constructor();
    /**
     * Creates a view that represents the body of a menu.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.MenuStyleConfiguration): some;
}