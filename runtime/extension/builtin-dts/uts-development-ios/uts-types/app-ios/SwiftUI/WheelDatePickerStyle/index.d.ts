import * as SwiftUI from 'SwiftUI';

/**
 * A date picker style that displays each component as columns in a scrollable
 
wheel.
 */
export class WheelDatePickerStyle{
    /**
     * Creates an instance of the wheel date picker style.
     */
    constructor();
    /**
     * Returns the appearance and interaction content for a 
.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.DatePickerStyleConfiguration): some;
}