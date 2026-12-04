import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';

export namespace MusicCatalogSearchSuggestionsResponse{
    /**
     * An item that represents a suggestion in the search suggestions response.
     */
    export class Suggestion{
        /**
         * The stable identity of the entity associated with this instance.
         */
        id: Swift.String
        /**
         * A term to display to the user to select from.
         */
        displayTerm: Swift.String
        /**
         * The term to use as a search input when using this suggestion.
         */
        searchTerm: Swift.String
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * Encodes this value into the given encoder.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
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
         * A textual representation of this instance.
         */
        description: Swift.String
        /**
         * A textual representation of this instance, suitable for debugging.
         */
        debugDescription: Swift.String
    }
}