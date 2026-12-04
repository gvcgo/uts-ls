import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as StoreKit from 'StoreKit';

export namespace Product{
    /**
     * Optional settings for a product purchase.
     */
    export class PurchaseOption{
        /**
         * Set a UUID to associate the purchase with an account in your system.
         * @paramLabel _
         */
        static appAccountToken(param1: Foundation.UUID): StoreKit.Product.PurchaseOption;
        /**
         * Add a number for a custom key to a purchase. 
         * @paramLabel key
         * @paramLabel value
         */
        static custom(key: Swift.String, value: Swift.String): StoreKit.Product.PurchaseOption;
        /**
         * Add a number for a custom key to a purchase. 
         * @paramLabel key
         * @paramLabel value
         */
        static custom(key: Swift.String, value: Swift.Double): StoreKit.Product.PurchaseOption;
        /**
         * Add a number for a custom key to a purchase. 
         * @paramLabel key
         * @paramLabel value
         */
        static custom(key: Swift.String, value: Swift.Bool): StoreKit.Product.PurchaseOption;
        /**
         * Add a number for a custom key to a purchase. 
         * @paramLabel key
         * @paramLabel value
         */
        static custom(key: Swift.String, value: Foundation.Data): StoreKit.Product.PurchaseOption;
        /**
         * Apply a promotional offer for an auto-renewable subscription.
         * @paramLabel offerID
         * @paramLabel keyID
         * @paramLabel nonce
         * @paramLabel signature
         * @paramLabel timestamp
         */
        static promotionalOffer(offerID: Swift.String, keyID: Swift.String, nonce: Foundation.UUID, signature: Foundation.Data, timestamp: Swift.Int): StoreKit.Product.PurchaseOption;
        /**
         * Indicate the quantity of items the customer is purchasing.
         * @paramLabel _
         */
        static quantity(param1: Swift.Int): StoreKit.Product.PurchaseOption;
        /**
         * Simulate an Ask to Buy scenario when testing your app in the sandbox environment.
         * @paramLabel _
         */
        static simulatesAskToBuyInSandbox(param1: Swift.Bool): StoreKit.Product.PurchaseOption;
        /**
         * Indicate whether a transaction needs to continue if the App Store storefront changes on the device during the transaction.
         * @paramLabel shouldContinuePurchase
         */
        static onStorefrontChange(shouldContinuePurchase: (param0: (StoreKit.Storefront))=> Swift.Bool): StoreKit.Product.PurchaseOption;
        /**
         * Hashes the essential components of this value by feeding them into the given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
        /**
         * A debug description of the purchase option.
         */
        debugDescription: Swift.String
    }
}