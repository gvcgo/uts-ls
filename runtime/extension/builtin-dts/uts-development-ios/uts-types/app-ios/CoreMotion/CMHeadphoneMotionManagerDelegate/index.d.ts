import * as CoreMotion from 'CoreMotion';

/**
 * A set of methods that defines an interface for connecting and disconnecting headphones.
 */
export interface CMHeadphoneMotionManagerDelegate<CMHeadphoneMotionManagerDelegate> extends NSObjectProtocol{
    /**
     * Performs a callback to the delegate after you connect headphones.
     * @paramLabel _
     */
    headphoneMotionManagerDidConnect<CMHeadphoneMotionManagerDelegate>(param1: CoreMotion.CMHeadphoneMotionManager): void;
    /**
     * Performs a callback to the delegate after you disconnect headphones.
     * @paramLabel _
     */
    headphoneMotionManagerDidDisconnect<CMHeadphoneMotionManagerDelegate>(param1: CoreMotion.CMHeadphoneMotionManager): void;
}