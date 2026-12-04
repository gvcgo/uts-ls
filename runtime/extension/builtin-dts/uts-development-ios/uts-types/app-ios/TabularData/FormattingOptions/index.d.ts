import * as TabularData from 'TabularData';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A set of parameters that indicate how to present the contents of data frame or column types to a printable string.
 */
export class FormattingOptions{
    /**
     * The largest number of characters a description can generate per line.
     */
    maximumLineWidth: Swift.Int
    /**
     * The largest number of characters a description can generate per cell.
     */
    maximumCellWidth: Swift.Int
    /**
     * The largest number of rows a description can generate.
     */
    maximumRowCount: Swift.Int
    /**
     * A Boolean that indicates whether the description prints a column’s type.
     */
    includesColumnTypes: Swift.Bool
    /**
     * The floating point format style.
     */
    floatingPointFormatStyle: Foundation.FloatingPointFormatStyle<Swift.Double>
    /**
     * The integer format style.
     */
    integerFormatStyle: Foundation.IntegerFormatStyle<Swift.Int>
    /**
     * The date format style.
     */
    dateFormatStyle: Foundation.Date.FormatStyle
    /**
     * The locale.
     */
    locale: Foundation.Locale
    /**
     * Creates a formatting options instance.
     */
    constructor();
    /**
     * Creates a formatting options instance.
     * @paramLabel locale
     */
    constructor(locale: Foundation.Locale);
    /**
     * Creates a formatting options instance.
     * @paramLabel maximumLineWidth
     * @paramLabel maximumCellWidth
     * @paramLabel maximumRowCount
     * @paramLabel includesColumnTypes
     */
    constructor(maximumLineWidth: Swift.Int, maximumCellWidth: Swift.Int, maximumRowCount: Swift.Int, includesColumnTypes: Swift.Bool);
}