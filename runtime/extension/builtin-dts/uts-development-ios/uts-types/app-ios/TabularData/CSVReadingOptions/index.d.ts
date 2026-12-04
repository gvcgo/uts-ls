import * as Foundation from 'Foundation';
import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

/**
 * A set of CSV file-reading options.
 */
export class CSVReadingOptions{
    /**
     * A Boolean value that indicates whether the CSV file has a header row.
     */
    hasHeaderRow: Swift.Bool
    /**
     * The set of strings that stores acceptable spellings for empty values.
     */
    nilEncodings: Swift.Set<Swift.String>
    /**
     * The set of strings that stores acceptable spellings for true Boolean values.
     */
    trueEncodings: Swift.Set<Swift.String>
    /**
     * The set of strings that stores acceptable spellings for false Boolean values.
     */
    falseEncodings: Swift.Set<Swift.String>
    /**
     * The type to use for floating-point numeric values.
     */
    floatingPointType: TabularData.CSVType
    /**
     * An array of closures that parse a date from a string.
     */
    dateParsers: (param0: (Swift.String))=> Foundation.Date[]
    /**
     * A Boolean value that indicates whether to ignore empty lines.
     */
    ignoresEmptyLines: Swift.Bool
    /**
     * A Boolean value that indicates whether to enable quoting.
     */
    usesQuoting: Swift.Bool
    /**
     * A Boolean value that indicates whether to enable escaping.
     */
    usesEscaping: Swift.Bool
    /**
     * The character that separates data fields in a CSV file, typically a comma.
     */
    delimiter: Swift.Character
    /**
     * The character that precedes other characters, such as quotation marks,
 
so that the parser interprets them as literal characters instead of special ones.
     */
    escapeCharacter: Swift.Character
    /**
     * Creates a set of options for reading a CSV file.
     * @paramLabel hasHeaderRow
     * @paramLabel nilEncodings
     * @paramLabel trueEncodings
     * @paramLabel falseEncodings
     * @paramLabel floatingPointType
     * @paramLabel ignoresEmptyLines
     * @paramLabel usesQuoting
     * @paramLabel usesEscaping
     * @paramLabel delimiter
     * @paramLabel escapeCharacter
     */
    constructor(hasHeaderRow: Swift.Bool, nilEncodings: Swift.Set<Swift.String>, trueEncodings: Swift.Set<Swift.String>, falseEncodings: Swift.Set<Swift.String>, floatingPointType: TabularData.CSVType, ignoresEmptyLines: Swift.Bool, usesQuoting: Swift.Bool, usesEscaping: Swift.Bool, delimiter: Swift.Character, escapeCharacter: Swift.Character);
    /**
     * @paramLabel _
     */
    addDateParseStrategy<T>(param1: T): void;
}