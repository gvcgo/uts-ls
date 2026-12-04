import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class DatePickerComponents{
    /**
     * The corresponding value of the raw type.
     */
    rawValue: Swift.UInt
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    /**
     * Displays hour and minute components based on the locale
     */
    static hourAndMinute: SwiftUI.DatePickerComponents
    /**
     * Displays day, month, and year based on the locale
     */
    static date: SwiftUI.DatePickerComponents
}