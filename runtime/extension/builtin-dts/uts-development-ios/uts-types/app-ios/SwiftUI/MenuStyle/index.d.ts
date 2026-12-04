import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface MenuStyle<Self.Body>{
    /**
     * Creates a view that represents the body of a menu.
     * @paramLabel configuration
     */
    makeBody<MenuStyle>(configuration: SwiftUI.MenuStyleConfiguration): Self.Body;
    /**
     * The default menu style, based on the menu’s context.
     */
    /**
     * A menu style that displays a button that toggles the display of
 
the menu’s contents when pressed.
     */
    /**
     * A menu style that displays a borderless button that toggles the display of
 
the menu’s contents when pressed.
     */
}

export namespace MenuStyle{
    export var automatic: SwiftUI.DefaultMenuStyle
    export var button: SwiftUI.ButtonMenuStyle
    export var borderlessButton: SwiftUI.BorderlessButtonMenuStyle
}