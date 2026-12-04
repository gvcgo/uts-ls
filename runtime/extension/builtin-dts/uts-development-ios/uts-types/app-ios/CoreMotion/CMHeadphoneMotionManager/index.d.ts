import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreMotion from 'CoreMotion';

/**
 * An object that starts and manages headphone motion services.
 */
export class CMHeadphoneMotionManager extends ObjectiveC.NSObject{
    /**
     * Returns the authorization status for monitoring headphone motion.
     */
    static authorizationStatus(): CoreMotion.CMAuthorizationStatus;
    /**
     * The object that receives headphone motion manager events.
     */
    delegate: CoreMotion.CMHeadphoneMotionManagerDelegate
    /**
     * A Boolean value that indicates whether the current device supports the headphone motion manager.
     */
    isDeviceMotionAvailable: Swift.Bool
    /**
     * A Boolean value that indicates whether the headphone motion manager is active.
     */
    isDeviceMotionActive: Swift.Bool
    /**
     * The latest device-motion data.
     */
    deviceMotion: CoreMotion.CMDeviceMotion
    /**
     * Starts device-motion updates with a handler.
     */
    startDeviceMotionUpdates(): void;
    /**
     * Starts device-motion updates with a handler.
     * @paramLabel to
     * @paramLabel withHandler
     */
    startDeviceMotionUpdates(to: Foundation.OperationQueue, withHandler: (param0: [CoreMotion.CMDeviceMotion, Error])=> void): void;
    /**
     * Stops device-motion updates.
     */
    stopDeviceMotionUpdates(): void;
    constructor();
}