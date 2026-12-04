import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as CoreFoundation from 'CoreFoundation';

/**
 * Information about a region likely to contain text detected in a still or video image. 
 */
export class CITextFeature extends CoreImage.CIFeature{
    /**
     * A rectangle indicating the position and extent of the feature in image coordinates.
     */
    bounds: CoreFoundation.CGRect
    /**
     * The upper-left corner of the detected text region, in image coordinates.
     */
    topLeft: CoreFoundation.CGPoint
    /**
     * The upper-right corner of the detected text region, in image coordinates.
     */
    topRight: CoreFoundation.CGPoint
    /**
     * The lower-left corner of the detected text region, in image coordinates.
     */
    bottomLeft: CoreFoundation.CGPoint
    /**
     * The lower-right corner of the detected text region, in image coordinates.
     */
    bottomRight: CoreFoundation.CGPoint
    /**
     * An array containing additional features detected within the feature.
     */
    subFeatures: any[]
    constructor();
}