import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A music item that represents a station.
 */
export class Station{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * The station artwork.
     */
    artwork: MusicKit.Artwork
    /**
     * The rating of the content that potentially plays while playing the station.
     */
    contentRating: MusicKit.ContentRating
    /**
     * The duration of the stream.
     */
    duration: Swift.Double
    /**
     * The notes about the station that appear in the Music app.
     */
    editorialNotes: MusicKit.EditorialNotes
    /**
     * The episode number of the station.
     */
    episodeNumber: Swift.Int
    /**
     * A Boolean value that indicates whether the station is live.
     */
    isLive: Swift.Bool
    /**
     * The name of the station.
     */
    name: Swift.String
    /**
     * The parameters to use to play the station.
     */
    playParameters: MusicKit.PlayParameters
    /**
     * The name of the entity that provides the station.
     */
    stationProviderName: Swift.String
    /**
     * The URL for the station.
     */
    url: Foundation.URL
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