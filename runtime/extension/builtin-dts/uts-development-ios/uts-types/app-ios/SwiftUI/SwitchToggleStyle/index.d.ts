import * as SwiftUI from 'SwiftUI';

/**
 * A toggle style that displays a leading label and a trailing switch.
 */
export class SwitchToggleStyle{
    /**
     * Creates a switch style with a tint color.
     */
    constructor();
    /**
     * Creates a switch style with a tint color.
     * @paramLabel tint
     */
    constructor(tint: SwiftUI.Color);
    /**
     * Creates a view that represents the body of a toggle switch.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.ToggleStyleConfiguration): some;
}