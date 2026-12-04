import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object containing results for a data request.
 */
export class MusicDataResponse{
    /**
     * The raw data returned by the Apple Music API endpoint
 
for the originating data request.
     */
    data: Foundation.Data
    /**
     * The URL response returned by the Apple Music API endpoint
 
for the originating data request.
     */
    urlResponse: Foundation.HTTPURLResponse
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
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
}