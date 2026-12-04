import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

export namespace CKOperation{
    /**
     * An object that describes how a CloudKit operation behaves.
     */
    export class Configuration extends ObjectiveC.NSObject{
        /**
         * The configuration’s container.
         */
        container: CloudKit.CKContainer
        /**
         * The priority that the system uses when it allocates resources to the operations that use this configuration.
         */
        qualityOfService: Foundation.QualityOfService
        /**
         * A Boolean value that indicates whether operations that use this configuration can send data over the cellular network.
         */
        allowsCellularAccess: Swift.Bool
        /**
         * A Boolean value that indicates whether the operations that use this configuration are long-lived.
         */
        isLongLived: Swift.Bool
        /**
         * The maximum amount of time that a request can take. 
         */
        timeoutIntervalForRequest: Swift.Double
        /**
         * The maximum amount of time that a resource request can take.
         */
        timeoutIntervalForResource: Swift.Double
        constructor();
    }
}