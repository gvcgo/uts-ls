import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * Constants that specify the current capabilities of the user’s music library on the device.
 */
export class SKCloudServiceCapability{
    /**
     * Initializes a cloud service capability with the provided raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The device allows playback of Apple Music catalog tracks.
     */
    static musicCatalogPlayback: StoreKit.SKCloudServiceCapability
    /**
     * The device allows subscription to the Apple Music catalog.
     */
    static musicCatalogSubscriptionEligible: StoreKit.SKCloudServiceCapability
    /**
     * The device allows tracks to be added to the user’s music library.
     */
    static addToCloudMusicLibrary: StoreKit.SKCloudServiceCapability
}