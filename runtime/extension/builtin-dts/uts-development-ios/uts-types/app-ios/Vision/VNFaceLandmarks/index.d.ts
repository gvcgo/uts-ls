import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * The abstract superclass for containers of face landmark information.
 */
export class VNFaceLandmarks extends ObjectiveC.NSObject{
    /**
     * A confidence estimate for the detected landmarks.
     */
    confidence: Swift.Float
}