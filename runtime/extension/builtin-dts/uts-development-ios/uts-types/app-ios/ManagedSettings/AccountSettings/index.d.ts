import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class AccountSettings{
    lockAccounts: Swift.Bool
    static lockAccounts: ManagedSettings.SettingMetadata<Swift.Bool>
}