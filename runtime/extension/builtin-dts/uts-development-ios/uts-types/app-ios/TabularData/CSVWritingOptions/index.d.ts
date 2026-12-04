import * as TabularData from 'TabularData';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A set of CSV file-writing options.
 */
export class CSVWritingOptions{
    /**
     * A Boolean value that indicates whether to write a header with the column names.
     */
    includesHeader: Swift.Bool
    /**
     * The format the CSV file generator uses to create date strings.
     */
    dateFormat: Swift.String
    /**
     * A closure that maps dates to their string representations.
     */
    dateFormatter: (param0: (Foundation.Date))=> Swift.String
    /**
     * The string the CSV file generator uses to represent nil values.
     */
    nilEncoding: Swift.String
    /**
     * The string the CSV file generator uses to represent true Boolean values.
     */
    trueEncoding: Swift.String
    /**
     * The string the CSV file generator uses to represent false Boolean values.
     */
    falseEncoding: Swift.String
    /**
     * The string the CSV file generator uses to represent a newline sequence.
     */
    newline: Swift.String
    /**
     * The character the CSV file generator uses to separate data fields in a CSV file.
     */
    delimiter: Swift.Character
    /**
     * Creates a set of options for writing a CSV file.
     */
    constructor();
    /**
     * Creates a set of options for writing a CSV file.
     * @paramLabel includesHeader
     * @paramLabel dateFormat
     * @paramLabel nilEncoding
     * @paramLabel trueEncoding
     * @paramLabel falseEncoding
     * @paramLabel newline
     * @paramLabel delimiter
     */
    constructor(includesHeader: Swift.Bool, dateFormat: Swift.String, nilEncoding: Swift.String, trueEncoding: Swift.String, falseEncoding: Swift.String, newline: Swift.String, delimiter: Swift.Character);
    /**
     * Creates a set of options for writing a CSV file.
     * @paramLabel includesHeader
     * @paramLabel nilEncoding
     * @paramLabel trueEncoding
     * @paramLabel falseEncoding
     * @paramLabel newline
     * @paramLabel delimiter
     */
    constructor(includesHeader: Swift.Bool, nilEncoding: Swift.String, trueEncoding: Swift.String, falseEncoding: Swift.String, newline: Swift.String, delimiter: Swift.Character);
}