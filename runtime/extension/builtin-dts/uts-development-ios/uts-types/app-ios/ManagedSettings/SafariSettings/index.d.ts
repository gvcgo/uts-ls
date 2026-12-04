export * from "./CookiePolicy"

import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class SafariSettings{
    denyAutoFill: Swift.Bool
    static denyAutoFill: ManagedSettings.SettingMetadata<Swift.Bool>
    cookiePolicy: ManagedSettings.SafariSettings.CookiePolicy
    static cookiePolicy: ManagedSettings.SettingMetadata<ManagedSettings.SafariSettings.CookiePolicy>
}