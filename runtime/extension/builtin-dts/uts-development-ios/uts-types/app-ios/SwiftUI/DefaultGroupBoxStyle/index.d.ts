import * as SwiftUI from 'SwiftUI';

/**
 * The default style for group box views.
 */
export class DefaultGroupBoxStyle{
    constructor();
    /**
     * Creates a view representing the body of a group box.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.GroupBoxStyleConfiguration): some;
}