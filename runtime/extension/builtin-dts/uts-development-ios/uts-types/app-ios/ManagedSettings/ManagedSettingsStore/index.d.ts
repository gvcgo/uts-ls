export * from "./Name"

import * as Combine from 'Combine';
import * as Swift from 'Swift';
import * as ManagedSettings from 'ManagedSettings';

export class ManagedSettingsStore{
    constructor();
    /**
     * @paramLabel named
     */
    constructor(named: ManagedSettings.ManagedSettingsStore.Name);
    account: ManagedSettings.AccountSettings
    application: ManagedSettings.ApplicationSettings
    appStore: ManagedSettings.AppStoreSettings
    cellular: ManagedSettings.CellularSettings
    dateAndTime: ManagedSettings.DateAndTimeSettings
    gameCenter: ManagedSettings.GameCenterSettings
    media: ManagedSettings.MediaSettings
    passcode: ManagedSettings.PasscodeSettings
    safari: ManagedSettings.SafariSettings
    shield: ManagedSettings.ShieldSettings
    siri: ManagedSettings.SiriSettings
    webContent: ManagedSettings.WebContentSettings
    clearAllSettings(): void;
    effectiveMaximumMovieRating: Swift.Int
    $effectiveMaximumMovieRating: Combine.Published
    effectiveMaximumTVShowRating: Swift.Int
    $effectiveMaximumTVShowRating: Combine.Published
}