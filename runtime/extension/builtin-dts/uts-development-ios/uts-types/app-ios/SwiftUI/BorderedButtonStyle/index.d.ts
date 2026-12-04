import * as SwiftUI from 'SwiftUI';

/**
 * A button style that applies standard border artwork based on the button’s
 
context.
 */
export class BorderedButtonStyle{
    /**
     * Creates a bordered button style with a tint color.
     */
    constructor();
    /**
     * Creates a view that represents the body of a button.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.PrimitiveButtonStyleConfiguration): some;
}