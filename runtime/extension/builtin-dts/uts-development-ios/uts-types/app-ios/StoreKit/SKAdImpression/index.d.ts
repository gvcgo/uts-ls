import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as StoreKit from 'StoreKit';

/**
 * A class that defines an ad impression for a view-through ad.
 */
export class SKAdImpression extends ObjectiveC.NSObject{
    /**
     * @paramLabel sourceAppStoreItemIdentifier
     * @paramLabel advertisedAppStoreItemIdentifier
     * @paramLabel adNetworkIdentifier
     * @paramLabel adCampaignIdentifier
     * @paramLabel adImpressionIdentifier
     * @paramLabel timestamp
     * @paramLabel signature
     * @paramLabel version
     */
    constructor(sourceAppStoreItemIdentifier: Foundation.NSNumber, advertisedAppStoreItemIdentifier: Foundation.NSNumber, adNetworkIdentifier: Swift.String, adCampaignIdentifier: Foundation.NSNumber, adImpressionIdentifier: Swift.String, timestamp: Foundation.NSNumber, signature: Swift.String, version: Swift.String);
    /**
     * The App Store ID of the app that displays the ad.
     */
    sourceAppStoreItemIdentifier: Foundation.NSNumber
    /**
     * The App Store ID of the app that the ad impression advertises.
     */
    advertisedAppStoreItemIdentifier: Foundation.NSNumber
    /**
     * A string that represents the advertising network’s unique identifier.
     */
    adNetworkIdentifier: Swift.String
    /**
     * A number that represents the advertising network’s campaign.
     */
    adCampaignIdentifier: Foundation.NSNumber
    sourceIdentifier: Foundation.NSNumber
    /**
     * A random value to use for added security.
     */
    adImpressionIdentifier: Swift.String
    /**
     * The type of the ad.
     */
    adType: Swift.String
    /**
     * A human-readable description of the ad.
     */
    adDescription: Swift.String
    /**
     * The name of the entity that purchased the ad.
     */
    adPurchaserName: Swift.String
    /**
     * A number that represents the UNIX time, in milliseconds, of the ad impression.
     */
    timestamp: Foundation.NSNumber
    /**
     * The advertising network’s cryptographic signature for the ad impression.
     */
    signature: Swift.String
    /**
     * The version of the SKAdNetwork API.
     */
    version: Swift.String
    constructor();
}