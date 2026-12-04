import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * Face information detected by a metadata capture output.
 */
export class AVMetadataFaceObject extends AVFoundation.AVMetadataObject{
    /**
     * The unique ID for this face metadata object.
     */
    faceID: Swift.Int
    /**
     * A Boolean value indicating whether there is a valid roll angle associated with the face.
     */
    hasRollAngle: Swift.Bool
    /**
     * The roll angle of the face specified in degrees.
     */
    rollAngle: CoreGraphics.CGFloat
    /**
     * A Boolean value indicating whether there is a valid yaw angle associated with the face.
     */
    hasYawAngle: Swift.Bool
    /**
     * The yaw angle of the face specified in degrees.
     */
    yawAngle: CoreGraphics.CGFloat
}