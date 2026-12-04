import * as SwiftUI from 'SwiftUI';

/**
 * The default progress view style in the current context of the view being
 
styled.
 */
export class DefaultProgressViewStyle{
    /**
     * Creates a default progress view style.
     */
    constructor();
    /**
     * Creates a view representing the body of a progress view.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.ProgressViewStyleConfiguration): some;
}