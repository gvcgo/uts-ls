import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

export namespace SKOverlay{
    /**
     * An object that represents the attributes of an overlay you use to recommend an App Clip’s corresponding full app.
     */
    export class AppClipConfiguration extends StoreKit.SKOverlay.Configuration{
        /**
         * Creates an object that represents the attributes of an overlay you use to recommend an App Clip’s corresponding app.
         * @paramLabel position
         */
        constructor(position: StoreKit.SKOverlay.Position);
        /**
         * A token you use to represent an ad campaign and measure its effectiveness.
         */
        campaignToken: Swift.String
        /**
         * A token that represents the provider of an app promotion campaign, and that you use to measure the campaign’s effectiveness.
         */
        providerToken: Swift.String
        /**
         * An identifier for a parent app’s custom product page.
         */
        customProductPageIdentifier: Swift.String
        /**
         * The release ID of the latest version of your parent app as displayed in App Store Connect.
         */
        latestReleaseID: Swift.String
        /**
         * The position of the overlay on the screen.
         */
        position: StoreKit.SKOverlay.Position
        /**
         * Sets an additional value for a key, such as a value for measuring the effectiveness of an ad campaign.
         * @paramLabel _
         * @paramLabel forKey
         */
        setAdditionalValue(param1: any, forKey: Swift.String): void;
        /**
         * Returns the object associated with the key.
         * @paramLabel forKey
         */
        additionalValue(forKey: Swift.String): any;
    }
}