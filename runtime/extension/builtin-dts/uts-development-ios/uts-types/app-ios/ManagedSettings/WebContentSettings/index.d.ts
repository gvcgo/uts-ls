export * from "./FilterPolicy"

import * as ManagedSettings from 'ManagedSettings';

export class WebContentSettings{
    blockedByFilter: ManagedSettings.WebContentSettings.FilterPolicy
    static blockedByFilter: ManagedSettings.SettingMetadata<ManagedSettings.WebContentSettings.FilterPolicy>
}