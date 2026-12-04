import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureDevice{
    export namespace SystemPressureState{
        /**
         * A structure that defines the factors affecting capture system performance.
         */
        export class Factors{
            /**
             * Creates a system pressure factor from its raw string value.
             * @paramLabel rawValue
             */
            constructor(rawValue: Swift.UInt);
            rawValue: Swift.UInt
            /**
             * The entire system is under elevated thermal load.
             */
            static systemTemperature: AVFoundation.AVCaptureDevice.SystemPressureState.Factors
            /**
             * The system’s peak power requirements exceed the battery’s current capacity.
             */
            static peakPower: AVFoundation.AVCaptureDevice.SystemPressureState.Factors
            /**
             * The module capturing depth information is operating at an elevated temperature.
             */
            static depthModuleTemperature: AVFoundation.AVCaptureDevice.SystemPressureState.Factors
        }
    }
}