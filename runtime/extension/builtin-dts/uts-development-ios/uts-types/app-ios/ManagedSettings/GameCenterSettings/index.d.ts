import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class GameCenterSettings{
    denyAddingFriends: Swift.Bool
    static denyAddingFriends: ManagedSettings.SettingMetadata<Swift.Bool>
    denyMultiplayerGaming: Swift.Bool
    static denyMultiplayerGaming: ManagedSettings.SettingMetadata<Swift.Bool>
}