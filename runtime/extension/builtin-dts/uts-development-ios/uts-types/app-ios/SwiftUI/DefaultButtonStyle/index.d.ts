import * as SwiftUI from 'SwiftUI';

/**
 * The default button style, based on the button’s context.
 */
export class DefaultButtonStyle{
    /**
     * Creates a default button style.
     */
    constructor();
    /**
     * Creates a view that represents the body of a button.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.PrimitiveButtonStyleConfiguration): some;
}