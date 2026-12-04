import * as SwiftUI from 'SwiftUI';

/**
 * A button style that applies standard border prominent artwork based
 
on the button’s context.
 */
export class BorderedProminentButtonStyle{
    /**
     * Creates a bordered prominent button style.
     */
    constructor();
    /**
     * Creates a view that represents the body of a button.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.PrimitiveButtonStyleConfiguration): some;
}