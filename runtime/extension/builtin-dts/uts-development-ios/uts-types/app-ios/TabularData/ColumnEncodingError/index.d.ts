import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

/**
 * A column encoding error.
 */
export class ColumnEncodingError{
    /**
     * The name of the column with the error.
     */
    columnName: Swift.String
    /**
     * The index of the column’s element with the error.
     */
    rowIndex: Swift.Int
    /**
     * The underlying encoding error.
     */
    encodingError: Swift.EncodingError
    /**
     * Creates a column encoding error.
     * @paramLabel columnName
     * @paramLabel rowIndex
     * @paramLabel encodingError
     */
    constructor(columnName: Swift.String, rowIndex: Swift.Int, encodingError: Swift.EncodingError);
    /**
     * A text representation of the column encoding error suitable for debugging.
     */
    debugDescription: Swift.String
}