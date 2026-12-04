import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * An object indicating the app or device that created a HealthKit sample
 */
export class HKSource extends ObjectiveC.NSObject{
    /**
     * The source’s name.
     */
    name: Swift.String
    /**
     * The source’s bundle identifier.
     */
    bundleIdentifier: Swift.String
    static default(): HealthKit.HKSource;
}