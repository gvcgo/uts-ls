import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A class that music requests use to fetch user tokens your app requires
 
to access Apple Music API.
 */
export class MusicUserTokenProvider{
    /**
     * Creates a user token provider.
     */
    constructor();
    /**
     * Fetches and returns a user token for Apple Music API.
     * @paramLabel for
     * @paramLabel options
     */
    userToken(_for: Swift.String, options: MusicKit.MusicTokenRequestOptions): Swift.String;
}