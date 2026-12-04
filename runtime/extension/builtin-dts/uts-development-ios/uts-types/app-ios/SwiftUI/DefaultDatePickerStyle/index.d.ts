import * as SwiftUI from 'SwiftUI';

/**
 * The default style for date pickers.
 */
export class DefaultDatePickerStyle{
    /**
     * Creates an instance of the default date picker style.
     */
    constructor();
    /**
     * Returns the appearance and interaction content for a 
.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.DatePickerStyleConfiguration): some;
}