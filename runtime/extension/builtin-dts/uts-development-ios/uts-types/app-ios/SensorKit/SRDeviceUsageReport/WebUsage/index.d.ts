import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Swift from 'Swift';

export namespace SRDeviceUsageReport{
    /**
     * An object that describes a user’s website usage.
     */
    export class WebUsage extends ObjectiveC.NSObject{
        /**
         * The amount of web usage time that the report spans.
         */
        totalUsageTime: Swift.Double
        constructor();
    }
}