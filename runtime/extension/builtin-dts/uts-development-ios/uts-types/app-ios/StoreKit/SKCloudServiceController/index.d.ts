import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * An object that determines the current capabilities of the user’s music library.
 */
export class SKCloudServiceController extends ObjectiveC.NSObject{
    /**
     * Returns the type of authorization the user has set for accessing the music library on the device.
     */
    static authorizationStatus(): StoreKit.SKCloudServiceAuthorizationStatus;
    /**
     * Asks the user for permission to access the music library on the device.
     * @paramLabel _
     */
    static requestAuthorization(param1: (param0: (StoreKit.SKCloudServiceAuthorizationStatus))=> void): void;
    /**
     * Asks the user for permission to access the music library on the device.
     */
    static requestAuthorization(): StoreKit.SKCloudServiceAuthorizationStatus;
    /**
     * Gets the current capabilities associated with the music library on the device.
     * @paramLabel completionHandler
     */
    requestCapabilities(completionHandler: (param0: [StoreKit.SKCloudServiceCapability, Error])=> void): void;
    /**
     * Gets the current capabilities associated with the music library on the device.
     */
    requestCapabilities(): StoreKit.SKCloudServiceCapability;
    /**
     * Gets the country code for the storefront associated with a user's iTunes account.
     * @paramLabel completionHandler
     */
    requestStorefrontCountryCode(completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * Gets the country code for the storefront associated with a user's iTunes account.
     */
    requestStorefrontCountryCode(): Swift.String;
    /**
     * Gets the device’s storefront identifier.
     * @paramLabel completionHandler
     */
    requestStorefrontIdentifier(completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * Gets the device’s storefront identifier.
     */
    requestStorefrontIdentifier(): Swift.String;
    /**
     * Returns a user token that you use to access personalized Apple Music content.
     * @paramLabel forDeveloperToken
     * @paramLabel completionHandler
     */
    requestUserToken(forDeveloperToken: Swift.String, completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * Returns a user token that you use to access personalized Apple Music content.
     * @paramLabel forDeveloperToken
     */
    requestUserToken(forDeveloperToken: Swift.String): Swift.String;
    /**
     * @paramLabel forClientToken
     * @paramLabel withCompletionHandler
     */
    requestPersonalizationToken(forClientToken: Swift.String, withCompletionHandler: (param0: [Swift.String, Error])=> void): void;
    constructor();
}