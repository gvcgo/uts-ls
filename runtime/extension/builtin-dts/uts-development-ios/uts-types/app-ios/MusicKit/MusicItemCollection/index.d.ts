import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';

/**
 * A collection of music items.
 */
export class MusicItemCollection<MusicItemType>{
    /**
     * An optional title for the collection.
     */
    title: Swift.String
    /**
     * A Boolean value that indicates whether the collection has information
 
that allows it to fetch a subsequent batch of items.
     */
    hasNextBatch: Swift.Bool
    /**
     * Fetches the next batch of items asynchronously.
     * @paramLabel limit
     */
    nextBatch<MusicItemType>(limit: Swift.Int): MusicKit.MusicItemCollection<MusicItemType>;
    /**
     * Fetches the next batch of items asynchronously.
     * @paramLabel limit
     */
    nextBatch<MusicItemType>(limit: Swift.Int): MusicKit.MusicItemCollection<MusicItemType>;
    /**
     * Creates an instance initialized with the given elements.
     * @paramLabel arrayLiteral
     */
    constructor<MusicItemType>(arrayLiteral: MusicItemType[]);
    /**
     * Creates an instance initialized with the given elements.
     * @paramLabel _
     */
    constructor<MusicItemType = S.Element, S>(param1: S);
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Swift.Range<Swift.Int>
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Swift.Int
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Swift.Int
    /**
     * Returns the position immediately before the given index.
     * @paramLabel before
     */
    index<MusicItemType>(before: Swift.Int): Swift.Int;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel before
     */
    formIndex<MusicItemType>(before: Swift.Int): void;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel after
     */
    index<MusicItemType>(after: Swift.Int): Swift.Int;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel after
     */
    formIndex<MusicItemType>(after: Swift.Int): void;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<MusicItemType>(param1: Swift.Int, offsetBy: Swift.Int): Swift.Int;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<MusicItemType>(param1: Swift.Int, offsetBy: Swift.Int, limitedBy: Swift.Int): Swift.Int;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<MusicItemType>(from: Swift.Int, to: Swift.Int): Swift.Int;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<MusicItemType>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Creates an instance initialized with the given elements.
     * @paramLabel from
     */
    constructor<MusicItemType>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode<MusicItemType>(to: Swift.Encoder): void;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
}