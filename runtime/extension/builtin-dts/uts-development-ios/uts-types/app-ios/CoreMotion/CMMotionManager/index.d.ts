import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreMotion from 'CoreMotion';
import * as Swift from 'Swift';

/**
 * The object for starting and managing motion services.  
 */
export class CMMotionManager extends ObjectiveC.NSObject{
    /**
     * The interval, in seconds, for providing accelerometer updates to the block handler.
     */
    accelerometerUpdateInterval: Swift.Double
    /**
     * A Boolean value that indicates whether an accelerometer is available on the device.
     */
    isAccelerometerAvailable: Swift.Bool
    /**
     * A Boolean value that indicates whether accelerometer updates are currently happening.
     */
    isAccelerometerActive: Swift.Bool
    /**
     * The latest sample of accelerometer data.
     */
    accelerometerData: CoreMotion.CMAccelerometerData
    /**
     * Starts accelerometer updates without a handler.
     */
    startAccelerometerUpdates(): void;
    /**
     * Starts accelerometer updates without a handler.
     * @paramLabel to
     * @paramLabel withHandler
     */
    startAccelerometerUpdates(to: Foundation.OperationQueue, withHandler: (param0: [CoreMotion.CMAccelerometerData, Error])=> void): void;
    /**
     * Stops accelerometer updates.
     */
    stopAccelerometerUpdates(): void;
    /**
     * The interval, in seconds, for providing gyroscope updates to the block handler. 
     */
    gyroUpdateInterval: Swift.Double
    /**
     * A Boolean value that indicates whether a gyroscope is available on the device. 
     */
    isGyroAvailable: Swift.Bool
    /**
     * A Boolean value that determines whether gyroscope updates are currently happening. 
     */
    isGyroActive: Swift.Bool
    /**
     * The latest sample of gyroscope data. 
     */
    gyroData: CoreMotion.CMGyroData
    /**
     * Starts gyroscope updates without a handler. 
     */
    startGyroUpdates(): void;
    /**
     * Starts gyroscope updates without a handler. 
     * @paramLabel to
     * @paramLabel withHandler
     */
    startGyroUpdates(to: Foundation.OperationQueue, withHandler: (param0: [CoreMotion.CMGyroData, Error])=> void): void;
    /**
     * Stops gyroscope updates. 
     */
    stopGyroUpdates(): void;
    /**
     * The interval, in seconds, at which the system delivers magnetometer data to the block handler.
     */
    magnetometerUpdateInterval: Swift.Double
    /**
     * A Boolean value that indicates whether a magnetometer is available on the device.
     */
    isMagnetometerAvailable: Swift.Bool
    /**
     * A Boolean value that determines whether magnetometer updates are currently happening.
     */
    isMagnetometerActive: Swift.Bool
    /**
     * The latest sample of magnetometer data.
     */
    magnetometerData: CoreMotion.CMMagnetometerData
    /**
     * Starts magnetometer updates without a block handler.
     */
    startMagnetometerUpdates(): void;
    /**
     * Starts magnetometer updates without a block handler.
     * @paramLabel to
     * @paramLabel withHandler
     */
    startMagnetometerUpdates(to: Foundation.OperationQueue, withHandler: (param0: [CoreMotion.CMMagnetometerData, Error])=> void): void;
    /**
     * Stops magnetometer updates.
     */
    stopMagnetometerUpdates(): void;
    /**
     * The interval, in seconds, for providing device-motion updates to the block handler. 
     */
    deviceMotionUpdateInterval: Swift.Double
    /**
     * Returns a bitmask specifying the available attitude reference frames on the device.
     */
    static availableAttitudeReferenceFrames(): CoreMotion.CMAttitudeReferenceFrame;
    /**
     * Returns either the reference frame currently being used or the default attitude reference frame.
     */
    attitudeReferenceFrame: CoreMotion.CMAttitudeReferenceFrame
    /**
     * A Boolean value that indicates whether the device-motion service is available on the device. 
     */
    isDeviceMotionAvailable: Swift.Bool
    /**
     * A Boolean value that determines whether the app is receiving updates from the device-motion service.
     */
    isDeviceMotionActive: Swift.Bool
    /**
     * The latest sample of device-motion data.
     */
    deviceMotion: CoreMotion.CMDeviceMotion
    /**
     * Starts device-motion updates without a block handler. 
     */
    startDeviceMotionUpdates(): void;
    /**
     * Starts device-motion updates without a block handler. 
     * @paramLabel to
     * @paramLabel withHandler
     */
    startDeviceMotionUpdates(to: Foundation.OperationQueue, withHandler: (param0: [CoreMotion.CMDeviceMotion, Error])=> void): void;
    /**
     * Starts device-motion updates without a block handler. 
     * @paramLabel using
     */
    startDeviceMotionUpdates(using: CoreMotion.CMAttitudeReferenceFrame): void;
    /**
     * Starts device-motion updates without a block handler. 
     * @paramLabel using
     * @paramLabel to
     * @paramLabel withHandler
     */
    startDeviceMotionUpdates(using: CoreMotion.CMAttitudeReferenceFrame, to: Foundation.OperationQueue, withHandler: (param0: [CoreMotion.CMDeviceMotion, Error])=> void): void;
    /**
     * Stops device-motion updates. 
     */
    stopDeviceMotionUpdates(): void;
    /**
     * Controls whether the device-movement display is shown.
     */
    showsDeviceMovementDisplay: Swift.Bool
    constructor();
}