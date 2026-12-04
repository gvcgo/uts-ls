import * as SwiftUI from 'SwiftUI';

/**
 * The default label style in the current context.
 */
export class DefaultLabelStyle{
    /**
     * Creates an automatic label style.
     */
    constructor();
    /**
     * Creates a view that represents the body of a label.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.LabelStyleConfiguration): some;
}