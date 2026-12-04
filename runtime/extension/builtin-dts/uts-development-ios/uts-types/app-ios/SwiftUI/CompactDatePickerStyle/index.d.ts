import * as SwiftUI from 'SwiftUI';

/**
 * A date picker style that displays the components in a compact, textual
 
format.
 */
export class CompactDatePickerStyle{
    /**
     * Creates an instance of the compact date picker style.
     */
    constructor();
    /**
     * Returns the appearance and interaction content for a 
.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.DatePickerStyleConfiguration): some;
}