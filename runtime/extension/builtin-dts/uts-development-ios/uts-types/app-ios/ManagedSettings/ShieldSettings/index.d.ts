export * from "./ActivityCategoryPolicy"

import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class ShieldSettings{
    applications: Swift.Set<ManagedSettings.Token>
    static applications: ManagedSettings.SettingMetadata<Swift.Set>
    applicationCategories: ManagedSettings.ShieldSettings.ActivityCategoryPolicy<ManagedSettings.Application>
    static applicationCategories: ManagedSettings.SettingMetadata<ManagedSettings.ShieldSettings.ActivityCategoryPolicy>
    webDomains: Swift.Set<ManagedSettings.Token>
    static webDomains: ManagedSettings.SettingMetadata<Swift.Set>
    webDomainCategories: ManagedSettings.ShieldSettings.ActivityCategoryPolicy<ManagedSettings.WebDomain>
    static webDomainCategories: ManagedSettings.SettingMetadata<ManagedSettings.ShieldSettings.ActivityCategoryPolicy>
}