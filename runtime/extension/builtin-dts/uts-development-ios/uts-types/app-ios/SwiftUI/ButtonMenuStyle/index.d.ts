import * as SwiftUI from 'SwiftUI';

/**
 * A menu style that displays a button that toggles the display of the
 
menu’s contents when pressed.
 */
export class ButtonMenuStyle{
    /**
     * Creates a button menu style.
     */
    constructor();
    /**
     * Creates a view that represents the body of a menu.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.MenuStyleConfiguration): some;
}