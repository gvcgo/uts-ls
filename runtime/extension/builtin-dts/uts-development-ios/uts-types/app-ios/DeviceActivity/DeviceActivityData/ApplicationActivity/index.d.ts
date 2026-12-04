import * as DeviceActivity from 'DeviceActivity';
import * as Swift from 'Swift';
import * as ManagedSettings from 'ManagedSettings';

export namespace DeviceActivityData{
    export class ApplicationActivity{
        /**
         * The application that accumulated the activity.
         */
        application: ManagedSettings.Application
        /**
         * The total activity for this application.
         */
        totalActivityDuration: Swift.Double
        /**
         * The number of pickups made directly to the application.
         */
        numberOfPickups: Swift.Int
        /**
         * The number of notifications made by the application.
         */
        numberOfNotifications: Swift.Int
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