import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class MediaSettings{
    denyBookstoreErotica: Swift.Bool
    static denyBookstoreErotica: ManagedSettings.SettingMetadata<Swift.Bool>
    denyExplicitContent: Swift.Bool
    static denyExplicitContent: ManagedSettings.SettingMetadata<Swift.Bool>
    denyMusicService: Swift.Bool
    static denyMusicService: ManagedSettings.SettingMetadata<Swift.Bool>
    maximumMovieRating: Swift.Int
    static maximumMovieRating: ManagedSettings.BoundedSettingMetadata<Swift.Int>
    maximumTVShowRating: Swift.Int
    static maximumTVShowRating: ManagedSettings.BoundedSettingMetadata<Swift.Int>
}