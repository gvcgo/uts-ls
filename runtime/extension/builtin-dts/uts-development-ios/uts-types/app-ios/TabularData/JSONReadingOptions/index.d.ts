import * as TabularData from 'TabularData';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A set of JSON file-reading options.
 */
export class JSONReadingOptions{
    /**
     * An array of closures that parse a date from a string.
     */
    dateParsers: (param0: (Swift.String))=> Foundation.Date[]
    /**
     * Creates a set of options for reading a JSON file.
     */
    constructor();
    /**
     * @paramLabel _
     */
    addDateParseStrategy<T>(param1: T): void;
}