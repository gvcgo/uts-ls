export * from "./Suggestion"

import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * An object that contains results for a catalog search suggestions request.
 */
export class MusicCatalogSearchSuggestionsResponse{
    /**
     * A collection of suggested terms.
     */
    suggestions: MusicKit.MusicCatalogSearchSuggestionsResponse.Suggestion[]
    /**
     * A collection of top results.
     */
    topResults: MusicKit.MusicItemCollection<MusicKit.MusicCatalogSearchResponse.TopResult>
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
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
}