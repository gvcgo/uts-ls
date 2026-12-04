import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureDevice{
    /**
     * A structure that defines the conditions in which to restrict camera switching.
     */
    export class PrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions{
        /**
         * Creates a switching behavior condition with an unsigned integer value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Restrict switching to a fallback camera only when the device’s video zoom changes.
         */
        static videoZoomChanged: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions
        /**
         * Restrict switching to a fallback camera only when the device’s focus mode changes.
         */
        static focusModeChanged: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions
        /**
         * Restrict switching to a fallback camera only when the device’s exposure mode changes.
         */
        static exposureModeChanged: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions
    }
}