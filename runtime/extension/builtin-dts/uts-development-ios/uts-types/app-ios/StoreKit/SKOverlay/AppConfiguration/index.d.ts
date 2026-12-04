import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

export namespace SKOverlay{
    /**
     * An object that represents the attributes of an overlay you use to recommend another app on the App Store.
     */
    export class AppConfiguration extends StoreKit.SKOverlay.Configuration{
        /**
         * Creates an object that represents the attributes of an overlay you use to recommend another app on the App Store.
         * @paramLabel appIdentifier
         * @paramLabel position
         */
        constructor(appIdentifier: Swift.String, position: StoreKit.SKOverlay.Position);
        /**
         * The iTunes identifier of the recommended app.
         */
        appIdentifier: Swift.String
        /**
         * A token you use to represent an ad campaign and measure its effectiveness.
         */
        campaignToken: Swift.String
        /**
         * A token that represents the provider of an app promotion campaign, and that you use to measure the campaign’s effectiveness.
         */
        providerToken: Swift.String
        /**
         * An optional identifier for an app’s custom product page.
         */
        customProductPageIdentifier: Swift.String
        /**
         * The release ID of the latest version of your app as displayed in App Store Connect.
         */
        latestReleaseID: Swift.String
        /**
         * The position of the overlay on the screen.
         */
        position: StoreKit.SKOverlay.Position
        /**
         * A Boolean value that indicates whether the user can dismiss the overlay.
         */
        userDismissible: Swift.Bool
        /**
         * Sets an additional value for a key; for example, a value for measuring the effectiveness of an ad campaign.
         * @paramLabel _
         * @paramLabel forKey
         */
        setAdditionalValue(param1: any, forKey: Swift.String): void;
        /**
         * Returns the object associated with the key.
         * @paramLabel forKey
         */
        additionalValue(forKey: Swift.String): any;
        /**
         * @paramLabel _
         */
        setAdImpression(param1: StoreKit.SKAdImpression): void;
    }
}