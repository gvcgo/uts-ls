import * as SwiftUI from 'SwiftUI';

/**
 * A progress view that visually indicates its progress using a circular
 
gauge.
 */
export class CircularProgressViewStyle{
    /**
     * Creates a circular progress view style with a tint color.
     */
    constructor();
    /**
     * Creates a circular progress view style with a tint color.
     * @paramLabel tint
     */
    constructor(tint: SwiftUI.Color);
    /**
     * Creates a view representing the body of a progress view.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.ProgressViewStyleConfiguration): some;
}