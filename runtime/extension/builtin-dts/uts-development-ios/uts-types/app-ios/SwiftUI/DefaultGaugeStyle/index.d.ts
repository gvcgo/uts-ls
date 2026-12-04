import * as SwiftUI from 'SwiftUI';

/**
 * The default gauge view style in the current context of the view being
 
styled.
 */
export class DefaultGaugeStyle{
    /**
     * Creates a default gauge style.
     */
    constructor();
    /**
     * Creates a view representing the body of a gauge.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.GaugeStyleConfiguration): some;
}