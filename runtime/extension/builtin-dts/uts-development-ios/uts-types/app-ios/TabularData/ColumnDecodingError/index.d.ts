import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

/**
 * A column decoding error.
 */
export class ColumnDecodingError{
    /**
     * The name of the column with the error.
     */
    columnName: Swift.String
    /**
     * The index of the column’s element with the error.
     */
    rowIndex: Swift.Int
    /**
     * The underlying decoding error.
     */
    decodingError: Swift.DecodingError
    /**
     * Creates a column decoding error.
     * @paramLabel columnName
     * @paramLabel rowIndex
     * @paramLabel decodingError
     */
    constructor(columnName: Swift.String, rowIndex: Swift.Int, decodingError: Swift.DecodingError);
    /**
     * A text representation of the column decoding error suitable for debugging.
     */
    debugDescription: Swift.String
}