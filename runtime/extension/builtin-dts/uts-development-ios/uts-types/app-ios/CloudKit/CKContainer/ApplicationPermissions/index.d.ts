import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

export namespace CKContainer{
    /**
     * Constants that represent the permissions that a user grants. 
     */
    export class ApplicationPermissions{
        /**
         * Creates a premission with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The user is discoverable using their email address. 
         */
        static userDiscoverability: CloudKit.CKContainer.ApplicationPermissions
    }
}