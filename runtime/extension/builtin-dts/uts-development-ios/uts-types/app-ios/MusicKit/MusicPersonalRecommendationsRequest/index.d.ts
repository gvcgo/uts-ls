import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A request that your app uses to fetch music recommendations
 
based on the user’s library and listening history.
 */
export class MusicPersonalRecommendationsRequest{
    /**
     * Creates a request to fetch default personal recommendations
 
for the user.
     */
    constructor();
    /**
     * Creates a request to fetch default personal recommendations
 
for the user.
     * @paramLabel refreshing
     */
    constructor<S>(refreshing: S);
    /**
     * A limit for the number of recommendations to return
 
in the personal recommendations response.
     */
    limit: Swift.Int
    /**
     * An offet for the request.
     */
    offset: Swift.Int
    /**
     * Fetches the music recommendations based on the user’s library
 
and listening history.
     */
    response(): MusicKit.MusicPersonalRecommendationsResponse;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
}