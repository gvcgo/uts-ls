export * from "./RefundRequestStatus"
export * from "./RefundRequestError"
export * from "./Transactions"
export * from "./OwnershipType"
export * from "./OfferType"
export * from "./RevocationReason"

import * as UIKit from 'UIKit';
import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Information that represents the customer’s purchase of a product in your app.
 */
export class Transaction{
    /**
     * The raw JSON representation of the transaction information.
     */
    jsonRepresentation: Foundation.Data
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Swift.UInt64
    /**
     * The original transaction identifier of a purchase.
     */
    originalID: Swift.UInt64
    /**
     * A unique ID that identifies subscription purchase events across devices, including subscription renewals.
     */
    webOrderLineItemID: Swift.String
    /**
     * The product identifier.
     */
    productID: Swift.String
    /**
     * The identifier of the subscription group that the subscription belongs to.
     */
    subscriptionGroupID: Swift.String
    /**
     * The bundle identifier for the app.
     */
    appBundleID: Swift.String
    /**
     * The date that App Store charged the user’s account for a purchased or restored product, or for a subscription purchase or renewal after a lapse.
     */
    purchaseDate: Foundation.Date
    /**
     * The date of purchase for the original transaction.
     */
    originalPurchaseDate: Foundation.Date
    /**
     * The date the subscription expires or renews.
     */
    expirationDate: Foundation.Date
    /**
     * The number of consumable products purchased.
     */
    purchasedQuantity: Swift.Int
    /**
     * A Boolean that indicates whether the user upgraded to another subscription.
     */
    isUpgraded: Swift.Bool
    /**
     * The subscription offer type for the current subscription period.
     */
    offerType: StoreKit.Transaction.OfferType
    /**
     * A string that identifies an offer applied to the current subscription.
     */
    offerID: Swift.String
    /**
     * The date that App Store refunded the transaction or revoked it from family sharing.
     */
    revocationDate: Foundation.Date
    /**
     * The reason that App Store refunded the transaction or revoked it from family sharing.
     */
    revocationReason: StoreKit.Transaction.RevocationReason
    /**
     * The type of the in-app purchase.
     */
    productType: StoreKit.Product.ProductType
    /**
     * A UUID that associates the transaction with a user on your own service.
     */
    appAccountToken: Foundation.UUID
    /**
     * The server environment that generates and signs the transaction.
     */
    environment: StoreKit.AppStore.Environment
    /**
     * A string representation of the server environment.
     */
    environmentStringRepresentation: Swift.String
    /**
     * The device verification value you use to verify whether the transaction belongs to the device.
     */
    deviceVerification: Foundation.Data
    /**
     * The UUID used to compute the device verification value.
     */
    deviceVerificationNonce: Foundation.UUID
    /**
     * A value that indicates whether the transaction was purchased by the user, or is made available to them through Family Sharing.
     */
    ownershipType: StoreKit.Transaction.OwnershipType
    /**
     * The date that the App Store signed the JWS transaction.
     */
    signedDate: Foundation.Date
    /**
     * Indicates to the App Store that the app delivered the purchased content or enabled the service to finish the transaction.
     */
    finish(): void;
    /**
     * Hashes the essential components of this value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    debugDescription: Swift.String
    /**
     * A sequence that emits all the transactions for the user, for your app.
     */
    static all: StoreKit.Transaction.Transactions
    /**
     * A sequence of the latest transactions that entitle a user to in-app purchases and subscriptions.
     */
    static currentEntitlements: StoreKit.Transaction.Transactions
    /**
     * Gets the latest transactions that entitle the user to a specified product.
     * @paramLabel for
     */
    static currentEntitlement(_for: Swift.String): StoreKit.VerificationResult<StoreKit.Transaction>;
    /**
     * Gets the user’s latest transaction for an in-app purchase.
     * @paramLabel for
     */
    static latest(_for: Swift.String): StoreKit.VerificationResult<StoreKit.Transaction>;
    /**
     * A sequence that emits unfinished transactions for the user.
     */
    static unfinished: StoreKit.Transaction.Transactions
    /**
     * The asynchronous sequence that emits a transaction when the system creates or updates transactions.
     */
    static updates: StoreKit.Transaction.Transactions
    /**
     * Present the refund request sheet for the specified transaction in a view controller.
     * @paramLabel in
     */
    beginRefundRequest(_in: UIKit.UIWindowScene): StoreKit.Transaction.RefundRequestStatus;
    /**
     * Present the refund request sheet for the specified transaction in a view controller.
     * @paramLabel for
     * @paramLabel in
     */
    static beginRefundRequest(_for: Swift.UInt64, _in: UIKit.UIWindowScene): StoreKit.Transaction.RefundRequestStatus;
}