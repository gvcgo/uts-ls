import * as SwiftUI from 'SwiftUI';

/**
 * A date picker style that displays an interactive calendar or clock.
 */
export class GraphicalDatePickerStyle{
    /**
     * Creates an instance of the graphical date picker style.
     */
    constructor();
    /**
     * Returns the appearance and interaction content for a 
.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.DatePickerStyleConfiguration): some;
}