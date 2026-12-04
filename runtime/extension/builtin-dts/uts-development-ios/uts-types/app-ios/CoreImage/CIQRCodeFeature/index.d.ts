import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

/**
 * Information about a Quick Response code (a kind of 2D barcode) detected in a still or video image. 
 */
export class CIQRCodeFeature extends CoreImage.CIFeature{
    /**
     * A rectangle indicating the position and extent of the feature in image coordinates.
     */
    bounds: CoreFoundation.CGRect
    /**
     * The upper-left corner of the detected barcode, in image coordinates.
     */
    topLeft: CoreFoundation.CGPoint
    /**
     * The upper-right corner of the detected barcode, in image coordinates.
     */
    topRight: CoreFoundation.CGPoint
    /**
     * The lower-left corner of the detected barcode, in image coordinates.
     */
    bottomLeft: CoreFoundation.CGPoint
    /**
     * The lower-right corner of the detected barcode, in image coordinates.
     */
    bottomRight: CoreFoundation.CGPoint
    /**
     * The string decoded from the detected barcode.
     */
    messageString: Swift.String
    /**
     * An abstract representation of a QR Code symbol.
     */
    symbolDescriptor: CoreImage.CIQRCodeDescriptor
    constructor();
}