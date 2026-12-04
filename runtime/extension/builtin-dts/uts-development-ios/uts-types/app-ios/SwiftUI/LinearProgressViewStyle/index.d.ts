import * as SwiftUI from 'SwiftUI';

/**
 * A progress view that visually indicates its progress using a horizontal bar.
 */
export class LinearProgressViewStyle{
    /**
     * Creates a linear progress view style with a tint color.
     */
    constructor();
    /**
     * Creates a linear progress view style with a tint color.
     * @paramLabel tint
     */
    constructor(tint: SwiftUI.Color);
    /**
     * Creates a view representing the body of a progress view.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.ProgressViewStyleConfiguration): some;
}