import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureDevice{
    export namespace SystemPressureState{
        /**
         * A structure that defines system pressure state levels.
         */
        export class Level{
            /**
             * Creates a system pressure level from its raw string value.
             * @paramLabel rawValue
             */
            constructor(rawValue: Swift.String);
            rawValue: Swift.String
            /**
             * A level that indicates the system pressure is normal and not under pressure.
             */
            static nominal: AVFoundation.AVCaptureDevice.SystemPressureState.Level
            /**
             * A level that indicates that system pressure is slightly elevated.
             */
            static fair: AVFoundation.AVCaptureDevice.SystemPressureState.Level
            /**
             * A level that indicates that system pressure is highly elevated.
             */
            static serious: AVFoundation.AVCaptureDevice.SystemPressureState.Level
            /**
             * System pressure is critically elevated.
             */
            static critical: AVFoundation.AVCaptureDevice.SystemPressureState.Level
            /**
             * System pressure is beyond critical, so the capture system has shut down.
             */
            static shutdown: AVFoundation.AVCaptureDevice.SystemPressureState.Level
        }
    }
}