export * from "./ErrorCorrectionLevel"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A concrete subclass of 
 that represents a square QR code symbol.
 */
export class CIQRCodeDescriptor extends CoreImage.CIBarcodeDescriptor{
    /**
     * The error-corrected payload containing the data encoded in the QR code.
     */
    errorCorrectedPayload: Foundation.Data
    /**
     * The version of the QR code.
     */
    symbolVersion: Swift.Int
    /**
     * The QR code's mask pattern.
     */
    maskPattern: Swift.UInt8
    /**
     * The QR code error correction level.
     */
    errorCorrectionLevel: CoreImage.CIQRCodeDescriptor.ErrorCorrectionLevel
    /**
     * Initializes a descriptor that can be used as input to the 
 filter.
     * @paramLabel payload
     * @paramLabel symbolVersion
     * @paramLabel maskPattern
     * @paramLabel errorCorrectionLevel
     */
    constructor(payload: Foundation.Data, symbolVersion: Swift.Int, maskPattern: Swift.UInt8, errorCorrectionLevel: CoreImage.CIQRCodeDescriptor.ErrorCorrectionLevel);
    /**
     * Initializes a descriptor that can be used as input to the 
 filter.
     */
    constructor();
}