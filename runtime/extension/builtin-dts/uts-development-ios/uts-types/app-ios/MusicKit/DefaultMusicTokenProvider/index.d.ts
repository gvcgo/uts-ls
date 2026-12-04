import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';

/**
 * The default token provider that music requests use to access
 
Apple Music API.
 */
export class DefaultMusicTokenProvider extends MusicKit.MusicUserTokenProvider{
    /**
     * Fetches and returns a developer token for Apple Music API.
     * @paramLabel options
     */
    developerToken(options: MusicKit.MusicTokenRequestOptions): Swift.String;
    /**
     * Creates a user token provider.
     */
    constructor();
}