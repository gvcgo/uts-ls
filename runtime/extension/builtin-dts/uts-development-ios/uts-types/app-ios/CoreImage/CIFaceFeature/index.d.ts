import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

/**
 * Information about a face detected in a still or video image. 
 */
export class CIFaceFeature extends CoreImage.CIFeature{
    /**
     * A rectangle indicating the position and dimensions of the face in image coordinates.
     */
    bounds: CoreFoundation.CGRect
    /**
     * A Boolean value that indicates whether the detector found the face’s left eye.
     */
    hasLeftEyePosition: Swift.Bool
    /**
     * The coordinates of the left eye, in image coordinates.
     */
    leftEyePosition: CoreFoundation.CGPoint
    /**
     * A Boolean value that indicates whether the detector found the face’s right eye.
     */
    hasRightEyePosition: Swift.Bool
    /**
     * The coordinates of the right eye, in image coordinates
     */
    rightEyePosition: CoreFoundation.CGPoint
    /**
     * A Boolean value that indicates whether the detector found the face’s mouth.
     */
    hasMouthPosition: Swift.Bool
    /**
     * The coordinates of the mouth, in image coordinates
     */
    mouthPosition: CoreFoundation.CGPoint
    /**
     * A Boolean value that indicates whether the face object has a tracking ID.
     */
    hasTrackingID: Swift.Bool
    /**
     * The tracking identifier of the face object.
     */
    trackingID: Swift.Int32
    /**
     * A Boolean value that indicates the face object has a tracking frame count.
     */
    hasTrackingFrameCount: Swift.Bool
    /**
     * The tracking frame count of the face.
     */
    trackingFrameCount: Swift.Int32
    /**
     * A Boolean value that indicates whether information about face rotation is available.
     */
    hasFaceAngle: Swift.Bool
    /**
     * The rotation of the face.
     */
    faceAngle: Swift.Float
    /**
     * A Boolean value that indicates whether a smile is detected in the face.
     */
    hasSmile: Swift.Bool
    /**
     * A Boolean value that indicates whether a closed left eye is detected in the face.
     */
    leftEyeClosed: Swift.Bool
    /**
     * A Boolean value that indicates whether a closed right eye is detected in the face.
     */
    rightEyeClosed: Swift.Bool
    constructor();
}