import * as SwiftUI from 'SwiftUI';

/**
 * A button style that doesn’t apply a border.
 */
export class BorderlessButtonStyle{
    /**
     * Creates a borderless button style.
     */
    constructor();
    /**
     * Creates a view that represents the body of a button.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.PrimitiveButtonStyleConfiguration): some;
}