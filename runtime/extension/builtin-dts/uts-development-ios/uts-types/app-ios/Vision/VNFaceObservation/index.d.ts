import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * Face or facial-feature information that an image analysis request detects.
 */
export class VNFaceObservation extends Vision.VNDetectedObjectObservation{
    /**
     * Creates an observation that contains the roll and yaw of the face.
     * @paramLabel requestRevision
     * @paramLabel boundingBox
     * @paramLabel roll
     * @paramLabel yaw
     */
    constructor(requestRevision: Swift.Int, boundingBox: CoreFoundation.CGRect, roll: Foundation.NSNumber, yaw: Foundation.NSNumber);
    /**
     * Creates an observation that contains the roll and yaw of the face.
     * @paramLabel requestRevision
     * @paramLabel boundingBox
     * @paramLabel roll
     * @paramLabel yaw
     * @paramLabel pitch
     */
    constructor(requestRevision: Swift.Int, boundingBox: CoreFoundation.CGRect, roll: Foundation.NSNumber, yaw: Foundation.NSNumber, pitch: Foundation.NSNumber);
    /**
     * The facial features of the detected face.
     */
    landmarks: Vision.VNFaceLandmarks2D
    /**
     * The roll angle of a face in radians.
     */
    roll: Foundation.NSNumber
    /**
     * The yaw angle of a face in radians.
     */
    yaw: Foundation.NSNumber
    /**
     * The pitch angle of a face in radians.
     */
    pitch: Foundation.NSNumber
    /**
     * Creates an observation that contains the roll and yaw of the face.
     * @paramLabel boundingBox
     */
    constructor(boundingBox: CoreFoundation.CGRect);
    /**
     * Creates an observation that contains the roll and yaw of the face.
     * @paramLabel requestRevision
     * @paramLabel boundingBox
     */
    constructor(requestRevision: Swift.Int, boundingBox: CoreFoundation.CGRect);
    /**
     * Creates an observation that contains the roll and yaw of the face.
     */
    constructor();
    /**
     * The capture quality of the face, normalized between 
 and 
.
     */
    faceCaptureQuality: Swift.Float
}