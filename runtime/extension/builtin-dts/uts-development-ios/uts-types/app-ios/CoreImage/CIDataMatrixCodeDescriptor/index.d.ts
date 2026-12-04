export * from "./ECCVersion"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A concrete subclass of 
 that represents a Data Matrix code symbol.
 */
export class CIDataMatrixCodeDescriptor extends CoreImage.CIBarcodeDescriptor{
    /**
     * The error-corrected payload that comprises the Data Matrix code symbol.
     */
    errorCorrectedPayload: Foundation.Data
    /**
     * The number of module rows.
     */
    rowCount: Swift.Int
    /**
     * The number of module columns.
     */
    columnCount: Swift.Int
    /**
     * The Data Matrix code ECC version.
     */
    eccVersion: CoreImage.CIDataMatrixCodeDescriptor.ECCVersion
    /**
     * Initializes a descriptor that can be used as input to the 
 filter.
     * @paramLabel payload
     * @paramLabel rowCount
     * @paramLabel columnCount
     * @paramLabel eccVersion
     */
    constructor(payload: Foundation.Data, rowCount: Swift.Int, columnCount: Swift.Int, eccVersion: CoreImage.CIDataMatrixCodeDescriptor.ECCVersion);
    /**
     * Initializes a descriptor that can be used as input to the 
 filter.
     */
    constructor();
}