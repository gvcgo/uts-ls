import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface PrimitiveButtonStyle<Self.Body>{
    /**
     * Creates a view that represents the body of a button.
     * @paramLabel configuration
     */
    makeBody<PrimitiveButtonStyle>(configuration: SwiftUI.PrimitiveButtonStyleConfiguration): Self.Body;
    /**
     * A button style that applies standard border prominent artwork based on
 
the button’s context.
     */
    /**
     * A button style that doesn’t style or decorate its content while idle,
 
but may apply a visual effect to indicate the pressed, focused, or
 
enabled state of the button.
     */
    /**
     * The default button style, based on the button’s context.
     */
    /**
     * A button style that doesn’t apply a border.
     */
    /**
     * A button style that applies standard border artwork based on the
 
button’s context.
     */
}

export namespace PrimitiveButtonStyle{
    export var borderedProminent: SwiftUI.BorderedProminentButtonStyle
    export var plain: SwiftUI.PlainButtonStyle
    export var automatic: SwiftUI.DefaultButtonStyle
    export var borderless: SwiftUI.BorderlessButtonStyle
    export var bordered: SwiftUI.BorderedButtonStyle
}