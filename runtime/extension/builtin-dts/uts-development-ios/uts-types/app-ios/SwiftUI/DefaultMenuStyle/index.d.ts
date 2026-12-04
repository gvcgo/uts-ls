import * as SwiftUI from 'SwiftUI';

/**
 * The default menu style, based on the menu’s context.
 */
export class DefaultMenuStyle{
    /**
     * Creates a default menu style.
     */
    constructor();
    /**
     * Creates a view that represents the body of a menu.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.MenuStyleConfiguration): some;
}