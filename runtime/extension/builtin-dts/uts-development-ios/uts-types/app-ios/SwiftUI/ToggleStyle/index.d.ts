import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface ToggleStyle<Self.Body>{
    /**
     * Creates a view that represents the body of a toggle.
     * @paramLabel configuration
     */
    makeBody<ToggleStyle>(configuration: SwiftUI.ToggleStyleConfiguration): Self.Body;
    /**
     * A toggle style that displays a leading label and a trailing switch.
     */
    /**
     * A toggle style that displays as a button with its label as the title.
     */
    /**
     * The default toggle style.
     */
}

export namespace ToggleStyle{
    export var switch: SwiftUI.SwitchToggleStyle
    export var button: SwiftUI.ButtonToggleStyle
    export var automatic: SwiftUI.DefaultToggleStyle
}