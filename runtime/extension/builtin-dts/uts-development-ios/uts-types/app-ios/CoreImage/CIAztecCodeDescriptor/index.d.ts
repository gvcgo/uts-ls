import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A concrete subclass of 
 that represents an Aztec code symbol.
 */
export class CIAztecCodeDescriptor extends CoreImage.CIBarcodeDescriptor{
    /**
     * The error-corrected payload containing the data encoded in the Aztec code.
     */
    errorCorrectedPayload: Foundation.Data
    /**
     * A Boolean value telling if the Aztec code is compact.
     */
    isCompact: Swift.Bool
    /**
     * The number of layers embedded in the Aztec code.
     */
    layerCount: Swift.Int
    /**
     * The number of data codewords in the Aztec code.
     */
    dataCodewordCount: Swift.Int
    /**
     * Initializes a descriptor that can be used as input to the 
 filter.
     * @paramLabel payload
     * @paramLabel isCompact
     * @paramLabel layerCount
     * @paramLabel dataCodewordCount
     */
    constructor(payload: Foundation.Data, isCompact: Swift.Bool, layerCount: Swift.Int, dataCodewordCount: Swift.Int);
    /**
     * Initializes a descriptor that can be used as input to the 
 filter.
     */
    constructor();
}