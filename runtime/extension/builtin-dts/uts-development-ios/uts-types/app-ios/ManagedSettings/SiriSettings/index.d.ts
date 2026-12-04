import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class SiriSettings{
    denySiri: Swift.Bool
    static denySiri: ManagedSettings.SettingMetadata<Swift.Bool>
}