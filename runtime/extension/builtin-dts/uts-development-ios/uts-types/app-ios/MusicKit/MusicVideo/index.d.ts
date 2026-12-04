import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A music item that represents a music video.
 */
export class MusicVideo{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * The artwork for the music video.
     */
    artwork: MusicKit.Artwork
    /**
     * The title of the album the music video appears on.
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
     * The rating of the content.
     */
    contentRating: MusicKit.ContentRating
    /**
     * The duration of the music video.
     */
    duration: Swift.Double
    /**
     * The editorial notes for the music video.
     */
    editorialNotes: MusicKit.EditorialNotes
    /**
     * The names of the music video’s associated genres.
     */
    genreNames: Swift.String[]
    /**
     * A Boolean value that indicates whether the music video has 4K content.
     */
    has4K: Swift.Bool
    /**
     * A Boolean value that indicates whether the music video
 
has HDR10-encoded content.
     */
    hasHDR: Swift.Bool
    /**
     * A Boolean value that indicates whether this content corresponds to a subscription video preview.
     */
    isPreview: Swift.Bool
    /**
     * The International Standard Recording Code (ISRC) for the music video.
     */
    isrc: Swift.String
    /**
     * The date when the user last played the music video on this device.
     */
    lastPlayedDate: Foundation.Date
    /**
     * The date when the user added the music video to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * The number of times the user played the music video.
     */
    playCount: Swift.Int
    /**
     * The parameters to use to play the music video.
     */
    playParameters: MusicKit.PlayParameters
    /**
     * The preview assets for the music video.
     */
    previewAssets: MusicKit.PreviewAsset[]
    /**
     * The release date (or expected prerelease date) for the music video.
     */
    releaseDate: Foundation.Date
    /**
     * The title of the music video.
     */
    title: Swift.String
    /**
     * The music video’s number in the album’s track list.
     */
    trackNumber: Swift.Int
    /**
     * The URL for the music video.
     */
    url: Foundation.URL
    /**
     * For classical music only, the name of the associated work.
     */
    workName: Swift.String
    /**
     * The music video’s associated albums.
     */
    albums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * The music video’s associated artists.
     */
    artists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * The music video’s associated genres.
     */
    genres: MusicKit.MusicItemCollection<MusicKit.Genre>
    /**
     * The music video’s associated songs.
     */
    songs: MusicKit.MusicItemCollection<MusicKit.Song>
    /**
     * A collection of additional music videos by the artist.
     */
    moreByArtist: MusicKit.MusicItemCollection<MusicKit.MusicVideo>
    /**
     * A collection of music videos in the same genre as this music video.
     */
    moreInGenre: MusicKit.MusicItemCollection<MusicKit.MusicVideo>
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