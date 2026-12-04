import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

export namespace Transaction{
    /**
     * The types the system uses to describe whether the user purchased the product or it’s available to them through Family Sharing.
     */
    export class OwnershipType{
        /**
         * The raw value of a transaction ownership type.
         */
        rawValue: Swift.String
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        /**
         * The transaction belongs to the purchaser.
         */
        static purchased: StoreKit.Transaction.OwnershipType
        /**
         * The transaction belongs to a family member who benefits from the service.
         */
        static familyShared: StoreKit.Transaction.OwnershipType
        /**
         * The localized text that describes the ownership type.
         */
        localizedDescription: Swift.String
    }
}