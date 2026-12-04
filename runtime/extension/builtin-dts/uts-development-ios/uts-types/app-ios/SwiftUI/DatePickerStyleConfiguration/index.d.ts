export * from "./Label"

import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';

/**
 * The properties of a 
.
 */
export class DatePickerStyleConfiguration{
    /**
     * A description of the 
.
     */
    label: SwiftUI.DatePickerStyleConfiguration.Label
    /**
     * The date value being displayed and selected.
     */
    selection: Foundation.Date
    $selection: SwiftUI.Binding<Foundation.Date>
    /**
     * The oldest selectable date.
     */
    minimumDate: Foundation.Date
    /**
     * The most recent selectable date.
     */
    maximumDate: Foundation.Date
    /**
     * The date components that the user is able to view and edit.
     */
    displayedComponents: SwiftUI.DatePickerComponents
}