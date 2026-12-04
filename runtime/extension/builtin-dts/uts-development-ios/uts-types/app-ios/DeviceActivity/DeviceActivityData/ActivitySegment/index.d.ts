import * as DeviceActivity from 'DeviceActivity';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace DeviceActivityData{
    /**
     * Represents the user’s activity during a particular date interval.
     */
    export class ActivitySegment{
        /**
         * The date interval of the activity segment.
         */
        dateInterval: Foundation.DateInterval
        /**
         * The total activity during the activity segment.
         */
        totalActivityDuration: Swift.Double
        /**
         * The date interval of the user’s longest activity session during the activity segment.
         */
        longestActivity: Foundation.DateInterval
        /**
         * The first time the user picked up the device during the activity segment.
         */
        firstPickup: Foundation.Date
        /**
         * The number of times the user picked up the device but did not use any applications.
         */
        totalPickupsWithoutApplicationActivity: Swift.Int
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}