import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * The abstract superclass for information about a specific face landmark.
 */
export class VNFaceLandmarkRegion extends ObjectiveC.NSObject{
    /**
     * The number of points in the face region.
     */
    pointCount: Swift.Int
}