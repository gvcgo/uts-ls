import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Swift from 'Swift';

export namespace SRDeviceUsageReport{
    /**
     * An object that describes the user’s app activity over a period of time. 
     */
    export class ApplicationUsage extends ObjectiveC.NSObject{
        /**
         * The bundle identifier of the app in use.
         */
        bundleIdentifier: Swift.String
        /**
         * The amount of time the user uses the app.
         */
        usageTime: Swift.Double
        /**
         * A pseudonymn for a real application identifier.
         */
        reportApplicationIdentifier: Swift.String
        /**
         * The text input session types that occur during application usage.
         */
        textInputSessions: SensorKit.SRTextInputSession[]
        constructor();
    }
}