import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class PasscodeSettings{
    lockPasscode: Swift.Bool
    static lockPasscode: ManagedSettings.SettingMetadata<Swift.Bool>
}