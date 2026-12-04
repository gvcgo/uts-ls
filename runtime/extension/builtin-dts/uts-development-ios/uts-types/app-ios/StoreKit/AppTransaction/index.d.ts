import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Information that represents the customer’s purchase of the app, cryptographically signed by the App Store.
 */
export class AppTransaction{
    /**
     * The raw JSON representation of the app transaction information.
     */
    jsonRepresentation: Foundation.Data
    /**
     * The unique identifier the App Store uses to identify the app.
     */
    appID: Swift.UInt64
    /**
     * The app version that the app transaction applies to.
     */
    appVersion: Swift.String
    /**
     * The number that the App Store uses to uniquely identify the version of the app.
     */
    appVersionID: Swift.UInt64
    /**
     * The bundle identifier that the app transaction applies to.
     */
    bundleID: Swift.String
    /**
     * The server environment that signs the app transaction.
     */
    environment: StoreKit.AppStore.Environment
    /**
     * The app version that the user originally purchased from the App Store.
     */
    originalAppVersion: Swift.String
    /**
     * The date the user originally purchased the app from the App Store.
     */
    originalPurchaseDate: Foundation.Date
    /**
     * The date the customer placed an order for the app before it’s available in the App Store.
     */
    preorderDate: Foundation.Date
    /**
     * The device verification value to use to verify whether the app transaction belongs to the device.
     */
    deviceVerification: Foundation.Data
    /**
     * The UUID used to compute the device verification value.
     */
    deviceVerificationNonce: Foundation.UUID
    /**
     * The date that the App Store signed the JWS app transaction.
     */
    signedDate: Foundation.Date
    /**
     * Gets the App Store-signed app transaction information for the app.
     */
    static shared: StoreKit.VerificationResult<StoreKit.AppTransaction>
    /**
     * Gets the App Store-signed app transaction information from the App Store server.
     */
    static refresh(): StoreKit.VerificationResult<StoreKit.AppTransaction>;
    /**
     * Hashes the essential components of the value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A string represenation of the instance, suitable for debugging.
     */
    debugDescription: Swift.String
}