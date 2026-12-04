export * from "./Factors"
export * from "./Level"

import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureDevice{
    /**
     * An object that provides information about OS and hardware status affecting capture system performance and availability.
     */
    export class SystemPressureState extends ObjectiveC.NSObject{
        /**
         * The overall level of performance constraints on the capture system.
         */
        level: AVFoundation.AVCaptureDevice.SystemPressureState.Level
        /**
         * The set of underlying causes for the system pressure level.
         */
        factors: AVFoundation.AVCaptureDevice.SystemPressureState.Factors
    }
}