export * from "./Item"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * An object that contains recommended items based on the user’s library
 
and listening history.
 */
export class MusicPersonalRecommendation{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * The title for the personal recommendation.
     */
    title: Swift.String
    /**
     * The reason for the personal recommendation.
     */
    reason: Swift.String
    /**
     * The next date for refreshing the personal recommendation.
     */
    nextRefreshDate: Foundation.Date
    /**
     * The types of items in the personal recommendation.
     */
    types: MusicKit.MusicPersonalRecommendationItem.Type[]
    /**
     * The albums for the personal recommendation.
     */
    albums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * The playlists for the personal recommendation.
     */
    playlists: MusicKit.MusicItemCollection<MusicKit.Playlist>
    /**
     * The stations for the personal recommendation.
     */
    stations: MusicKit.MusicItemCollection<MusicKit.Station>
    /**
     * The items for the personal recommendation.
     */
    items: MusicKit.MusicItemCollection<MusicKit.MusicPersonalRecommendation.Item>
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