import * as SwiftUI from 'SwiftUI';

/**
 * A toggle style that displays as a button with its label as the title.
 */
export class ButtonToggleStyle{
    /**
     * Creates a button toggle style.
     */
    constructor();
    /**
     * Creates a view that represents the body of a toggle button.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.ToggleStyleConfiguration): some;
}