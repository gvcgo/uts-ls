import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

export namespace Product{
    /**
     * The types of in-app purchases.
     */
    export class ProductType{
        /**
         * The value for product type as a backing value.
         */
        rawValue: Swift.String
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        /**
         * A consumable in-app purchase.
         */
        static consumable: StoreKit.Product.ProductType
        /**
         * A non-consumable in-app purchase.
         */
        static nonConsumable: StoreKit.Product.ProductType
        /**
         * A non-renewing subscription.
         */
        static nonRenewable: StoreKit.Product.ProductType
        /**
         * An auto-renewable subscription.
         */
        static autoRenewable: StoreKit.Product.ProductType
        localizedDescription: Swift.String
    }
}