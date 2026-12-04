import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class ApplicationSettings{
    blockedApplications: Swift.Set<ManagedSettings.Application>
    static blockedApplications: ManagedSettings.SettingMetadata<Swift.Set>
    denyAppInstallation: Swift.Bool
    static denyAppInstallation: ManagedSettings.SettingMetadata<Swift.Bool>
    denyAppRemoval: Swift.Bool
    static denyAppRemoval: ManagedSettings.SettingMetadata<Swift.Bool>
}