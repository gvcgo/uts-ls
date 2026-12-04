import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that provides locale-correct formatting of a list of items using the appropriate separator and conjunction.
 */
export class ListFormatter extends Foundation.Formatter{
    /**
     * The locale to use when formatting items in the list.
     */
    locale: Foundation.Locale
    /**
     * An object that formats each item in the list.
     */
    itemFormatter: Foundation.Formatter
    /**
     * Constructs a formatted string from an array of strings that uses the list format specific to the current locale.
     * @paramLabel byJoining
     */
    static localizedString(byJoining: Swift.String[]): Swift.String;
    /**
     * Creates a formatted string for an array of items.
     * @paramLabel from
     */
    string(from: any[]): Swift.String;
    /**
     * Creates a formatted string for an array of items.
     * @paramLabel for
     */
    string(_for: any): Swift.String;
    constructor();
}