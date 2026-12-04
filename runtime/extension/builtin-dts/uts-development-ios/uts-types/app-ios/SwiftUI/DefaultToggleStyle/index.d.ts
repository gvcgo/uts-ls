import * as SwiftUI from 'SwiftUI';

/**
 * The default toggle style.
 */
export class DefaultToggleStyle{
    /**
     * Creates a default toggle style.
     */
    constructor();
    /**
     * Creates a view that represents the body of a toggle.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.ToggleStyleConfiguration): some;
}