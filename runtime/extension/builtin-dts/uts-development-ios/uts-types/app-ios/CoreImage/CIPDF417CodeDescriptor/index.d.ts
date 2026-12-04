import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A concrete subclass of 
 that represents a PDF 417 symbol.
 */
export class CIPDF417CodeDescriptor extends CoreImage.CIBarcodeDescriptor{
    /**
     * The error-corrected payload containing the data encoded in the PDF417 code.
     */
    errorCorrectedPayload: Foundation.Data
    /**
     * A boolean value telling if the PDF417 code is compact.
     */
    isCompact: Swift.Bool
    /**
     * The number of rows in the PDF417 code.
     */
    rowCount: Swift.Int
    /**
     * The number of columns in the PDF417 code.
     */
    columnCount: Swift.Int
    /**
     * Initializes a descriptor that can be used as input to the 
 filter.
     * @paramLabel payload
     * @paramLabel isCompact
     * @paramLabel rowCount
     * @paramLabel columnCount
     */
    constructor(payload: Foundation.Data, isCompact: Swift.Bool, rowCount: Swift.Int, columnCount: Swift.Int);
    /**
     * Initializes a descriptor that can be used as input to the 
 filter.
     */
    constructor();
}