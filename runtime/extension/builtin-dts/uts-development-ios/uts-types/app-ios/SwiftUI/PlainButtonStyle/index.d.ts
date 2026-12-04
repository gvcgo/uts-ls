import * as SwiftUI from 'SwiftUI';

/**
 * A button style that doesn’t style or decorate its content while idle, but
 
may apply a visual effect to indicate the pressed, focused, or enabled state
 
of the button.
 */
export class PlainButtonStyle{
    /**
     * Creates a plain button style.
     */
    constructor();
    /**
     * Creates a view that represents the body of a button.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.PrimitiveButtonStyleConfiguration): some;
}