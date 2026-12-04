import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

export namespace MLDataTable{
    /**
     * The options for parsing a comma-separated values (CSV) file into a data
 
table for a machine learning model.
     */
    export class ParsingOptions{
        /**
         * A Boolean value indicating whether an input CSV file contains a
 
header.
         */
        containsHeader: Swift.Bool
        /**
         * The character that separates the data fields in a CSV file.
         */
        delimiter: Swift.String
        /**
         * The character that marks the beginning of a comment, or text to
 
ignore, in a CSV file.
         */
        comment: Swift.String
        /**
         * The character that marks a C escape sequence in a CSV file.
         */
        escape: Swift.String
        /**
         * A Boolean value indicating whether two consecutive quotes (
)
 
represent a single quote (
) in a CSV file.
         */
        doubleQuote: Swift.Bool
        /**
         * The character that represents a quote (
) in a CSV file.
         */
        quote: Swift.String
        /**
         * A Boolean value indicating whether to ignore leading spaces of a
 
data field.
         */
        skipInitialSpaces: Swift.Bool
        /**
         * A list of strings that represent missing values in a CSV file.
         */
        missingValues: Swift.String[]
        /**
         * The character that represents the end of a line in a CSV file.
         */
        lineTerminator: Swift.String
        /**
         * The list of column names to import from a CSV file; otherwise 
 
to import all columns.
         */
        selectColumns: Swift.String[]
        /**
         * The maximum number of rows to import form a CSV file; otherwise
 
 to import all rows.
         */
        maxRows: Swift.Int
        /**
         * The number of starting rows to skip from the start of a CSV file.
         */
        skipRows: Swift.Int
        /**
         * Creates CSV parsing options.
         * @paramLabel containsHeader
         * @paramLabel delimiter
         * @paramLabel comment
         * @paramLabel escape
         * @paramLabel doubleQuote
         * @paramLabel quote
         * @paramLabel skipInitialSpaces
         * @paramLabel missingValues
         * @paramLabel lineTerminator
         * @paramLabel selectColumns
         * @paramLabel maxRows
         * @paramLabel skipRows
         */
        constructor(containsHeader: Swift.Bool, delimiter: Swift.String, comment: Swift.String, escape: Swift.String, doubleQuote: Swift.Bool, quote: Swift.String, skipInitialSpaces: Swift.Bool, missingValues: Swift.String[], lineTerminator: Swift.String, selectColumns: Swift.String[], maxRows: Swift.Int, skipRows: Swift.Int);
    }
}