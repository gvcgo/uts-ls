import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A request that your app uses to fetch items the user has recently played.
 */
export class MusicRecentlyPlayedRequest<MusicItemType>{
    /**
     * Creates a request for items the user has recently played.
     */
    constructor<MusicItemType>();
    /**
     * A limit for the number of items to return
 
in the response that contains items the user has recently played.
     */
    limit: Swift.Int
    /**
     * An offet for the request.
     */
    offset: Swift.Int
    /**
     * Fetches items the user has recently played.
     */
    response<MusicItemType>(): MusicKit.MusicRecentlyPlayedResponse<MusicItemType>;
}