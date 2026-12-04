export * from "./Error"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as MusicKit from 'MusicKit';

/**
 * A request for loading data from an arbitrary Apple Music API endpoint.
 */
export class MusicDataRequest{
    /**
     * Creates a data request with a URL request.
     * @paramLabel urlRequest
     */
    constructor(urlRequest: Foundation.URLRequest);
    /**
     * The URL request for the data request.
     */
    urlRequest: Foundation.URLRequest
    /**
     * Fetches data from the Apple Music API endpoint that
 
the URL request defines.
     */
    response(): MusicKit.MusicDataResponse;
    /**
     * Fetches the current country code for the user’s Apple Music account.
     */
    static currentCountryCode: Swift.String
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
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * The shared token provider for fetching tokens
 
that Apple Music API requires.
     */
    static tokenProvider: MusicKit.MusicTokenProvider
}