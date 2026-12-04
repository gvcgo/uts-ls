import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';

export interface MusicDeveloperTokenProvider<MusicDeveloperTokenProvider> extends Sendable{
    /**
     * Fetches and returns a developer token for Apple Music API.
     * @paramLabel options
     */
    developerToken<MusicDeveloperTokenProvider>(options: MusicKit.MusicTokenRequestOptions): Swift.String;
}