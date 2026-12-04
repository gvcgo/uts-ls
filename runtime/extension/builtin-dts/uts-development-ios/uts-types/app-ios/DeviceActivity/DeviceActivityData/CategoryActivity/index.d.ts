import * as DeviceActivity from 'DeviceActivity';
import * as Swift from 'Swift';
import * as ManagedSettings from 'ManagedSettings';

export namespace DeviceActivityData{
    /**
     * A categorized representation of a user’s application and web domain activity.
     */
    export class CategoryActivity{
        /**
         * The category of the activity.
         */
        category: ManagedSettings.ActivityCategory
        /**
         * The user’s total activity for this category.
         */
        totalActivityDuration: Swift.Double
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