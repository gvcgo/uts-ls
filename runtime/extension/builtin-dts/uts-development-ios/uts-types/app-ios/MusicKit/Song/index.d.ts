import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A music item that represents a song.
 */
export class Song{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * The artwork for the song.
     */
    artwork: MusicKit.Artwork
    /**
     * The title of the album the song appears on.
     */
    albumTitle: Swift.String
    /**
     * The artist’s name.
     */
    artistName: Swift.String
    /**
     * The artist’s URL.
     */
    artistURL: Foundation.URL
    /**
     * For classical music only, the name of the artist or composer to attribute to the song.
     */
    attribution: Swift.String
    /**
     * The variants that indicate the quality of audio available for the song.
     */
    audioVariants: MusicKit.AudioVariant[]
    /**
     * The name of the song’s composer.
     */
    composerName: Swift.String
    /**
     * The rating of the content.
     */
    contentRating: MusicKit.ContentRating
    /**
     * The number of the disc the song appears on.
     */
    discNumber: Swift.Int
    /**
     * The duration of the song.
     */
    duration: Swift.Double
    /**
     * The editorial notes for the song.
     */
    editorialNotes: MusicKit.EditorialNotes
    /**
     * The names of the song’s associated genres.
     */
    genreNames: Swift.String[]
    /**
     * A Boolean value that indicates whether the song has lyrics available in the catalog. If true, the song has lyrics available; otherwise, it doesn’t.
     */
    hasLyrics: Swift.Bool
    /**
     * A Boolean value that indicates whether the song is
 
an Apple Digital Master.
     */
    isAppleDigitalMaster: Swift.Bool
    /**
     * The International Standard Recording Code (ISRC) for the song.
     */
    isrc: Swift.String
    /**
     * The date when the user last played the song on this device.
     */
    lastPlayedDate: Foundation.Date
    /**
     * The date when the user added the song to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * For classical music only, the movement count of this song.
     */
    movementCount: Swift.Int
    /**
     * For classical music only, the movement name of this song.
     */
    movementName: Swift.String
    /**
     * For classical music only, the movement number of this song.
     */
    movementNumber: Swift.Int
    /**
     * The number of times the user played the song.
     */
    playCount: Swift.Int
    /**
     * The parameters to use to play the song.
     */
    playParameters: MusicKit.PlayParameters
    /**
     * The preview assets for the song.
     */
    previewAssets: MusicKit.PreviewAsset[]
    /**
     * The release date (or expected prerelease date) for the song.
     */
    releaseDate: Foundation.Date
    /**
     * The title of the song.
     */
    title: Swift.String
    /**
     * The song’s number in the album’s track list.
     */
    trackNumber: Swift.Int
    /**
     * The URL for the song.
     */
    url: Foundation.URL
    /**
     * For classical music only, the name of the associated work.
     */
    workName: Swift.String
    /**
     * The song’s associated albums.
     */
    albums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * The song’s associated artists.
     */
    artists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * The song’s associated genres.
     */
    genres: MusicKit.MusicItemCollection<MusicKit.Genre>
    /**
     * The song’s associated station.
     */
    station: MusicKit.Station
    /**
     * The song’s composers.
     */
    composers: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * The song’s associated music videos.
     */
    musicVideos: MusicKit.MusicItemCollection<MusicKit.MusicVideo>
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