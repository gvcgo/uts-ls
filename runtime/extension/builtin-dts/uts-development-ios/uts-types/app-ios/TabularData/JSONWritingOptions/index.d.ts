import * as TabularData from 'TabularData';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A set of JSON file-reading options.
 */
export class JSONWritingOptions{
    /**
     * A Boolean value that indicates whether to sort the keys.
     */
    sortKeys: Swift.Bool
    /**
     * A Boolean value that indicates whether to split lines and indent the generated JSON.
     */
    prettyPrint: Swift.Bool
    /**
     * A closure that maps dates to their string representations.
     */
    dateFormatter: (param0: (Foundation.Date))=> Swift.String
    /**
     * Creates a set of options for writing a JSON file.
     */
    constructor();
}