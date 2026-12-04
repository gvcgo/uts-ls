import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * Keys used to specify the types of setup options for a cloud service.
 */
export class SKCloudServiceSetupOptionsKey{
    /**
     * Initializes a cloud service setup options key based on the provided raw value. 
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key that specifies the action for a setup entry point.
     */
    static action: StoreKit.SKCloudServiceSetupOptionsKey
    /**
     * A key that specifies the iTunes Store item that the user is trying to access through the service.
     */
    static iTunesItemIdentifier: StoreKit.SKCloudServiceSetupOptionsKey
    /**
     * A key that specifies the iTunes Store affiliate token.
     */
    static affiliateToken: StoreKit.SKCloudServiceSetupOptionsKey
    /**
     * A key that specifies the iTunes Store affiliate campaign token.
     */
    static campaignToken: StoreKit.SKCloudServiceSetupOptionsKey
    /**
     * A key that is used to select the main message presented to the user for this setup view.
     */
    static messageIdentifier: StoreKit.SKCloudServiceSetupOptionsKey
}