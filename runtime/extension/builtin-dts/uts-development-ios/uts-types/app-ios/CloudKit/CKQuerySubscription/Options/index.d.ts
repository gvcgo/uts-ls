import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

export namespace CKQuerySubscription{
    /**
     * Configuration options for a query subscription.
     */
    export class Options{
        /**
         * Creates a query subscription option using the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * An option that instructs CloudKit to send a push notification when it creates a record that matches a subscription’s criteria.
         */
        static firesOnRecordCreation: CloudKit.CKQuerySubscription.Options
        /**
         * An option that instructs CloudKit to send a push notification when it modifies a record that matches a subscription’s criteria.
         */
        static firesOnRecordUpdate: CloudKit.CKQuerySubscription.Options
        /**
         * An option that instructs CloudKit to send a push notification when it deletes a record that matches a subscription’s criteria. 
         */
        static firesOnRecordDeletion: CloudKit.CKQuerySubscription.Options
        /**
         * An option that instructs CloudKit to send a push notification only once. 
         */
        static firesOnce: CloudKit.CKQuerySubscription.Options
    }
}