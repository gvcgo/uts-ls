import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class AppStoreSettings{
    denyInAppPurchases: Swift.Bool
    static denyInAppPurchases: ManagedSettings.SettingMetadata<Swift.Bool>
    maximumRating: Swift.Int
    static maximumRating: ManagedSettings.BoundedSettingMetadata<Swift.Int>
    requirePasswordForPurchases: Swift.Bool
    static requirePasswordForPurchases: ManagedSettings.SettingMetadata<Swift.Bool>
}