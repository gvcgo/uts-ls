import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Swift from 'Swift';

/**
 * The device’s orientation relative to a known frame of reference at a point in time.
 */
export class CMAttitude extends ObjectiveC.NSObject{
    /**
     * The roll of the device, in radians.
     */
    roll: Swift.Double
    /**
     * The pitch of the device, in radians.
     */
    pitch: Swift.Double
    /**
     * The yaw of the device, in radians.
     */
    yaw: Swift.Double
    /**
     * Returns a rotation matrix representing the device's attitude.
     */
    rotationMatrix: CoreMotion.CMRotationMatrix
    /**
     * Returns a quaternion representing the device's attitude.
     */
    quaternion: CoreMotion.CMQuaternion
    /**
     * Yields the change in attitude given a specific attitude.
     * @paramLabel byInverseOf
     */
    multiply(byInverseOf: CoreMotion.CMAttitude): void;
    constructor();
}