import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An object that represents barcode information that an image analysis request detects.
 */
export class VNBarcodeObservation extends Vision.VNRectangleObservation{
    /**
     * The symbology of the observed barcode.
     */
    symbology: Vision.VNBarcodeSymbology
    /**
     * A string value that represents the barcode payload.
     */
    payloadStringValue: Swift.String
    /**
     * @paramLabel requestRevision
     * @paramLabel topLeft
     * @paramLabel bottomLeft
     * @paramLabel bottomRight
     * @paramLabel topRight
     */
    constructor(requestRevision: Swift.Int, topLeft: CoreFoundation.CGPoint, bottomLeft: CoreFoundation.CGPoint, bottomRight: CoreFoundation.CGPoint, topRight: CoreFoundation.CGPoint);
    /**
     * @paramLabel boundingBox
     */
    constructor(boundingBox: CoreFoundation.CGRect);
    /**
     * @paramLabel requestRevision
     * @paramLabel boundingBox
     */
    constructor(requestRevision: Swift.Int, boundingBox: CoreFoundation.CGRect);
    constructor();
}