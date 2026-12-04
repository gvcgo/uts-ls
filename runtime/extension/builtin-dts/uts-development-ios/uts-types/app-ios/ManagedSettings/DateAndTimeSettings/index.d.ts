import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class DateAndTimeSettings{
    requireAutomaticDateAndTime: Swift.Bool
    static requireAutomaticDateAndTime: ManagedSettings.SettingMetadata<Swift.Bool>
}