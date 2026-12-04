import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface DatePickerStyle<Self.Body, Self._Body>{
    /**
     * Returns the appearance and interaction content for a 
.
     * @paramLabel configuration
     */
    makeBody<DatePickerStyle>(configuration: SwiftUI.DatePickerStyleConfiguration): Self.Body;
    /**
     * The default style for date pickers.
     */
    /**
     * A date picker style that displays an interactive calendar or clock.
     */
    /**
     * A date picker style that displays each component as columns in a
 
scrollable wheel.
     */
    /**
     * A date picker style that displays the components in a compact, textual
 
format.
     */
}

export namespace DatePickerStyle{
    export var automatic: SwiftUI.DefaultDatePickerStyle
    export var graphical: SwiftUI.GraphicalDatePickerStyle
    export var wheel: SwiftUI.WheelDatePickerStyle
    export var compact: SwiftUI.CompactDatePickerStyle
}