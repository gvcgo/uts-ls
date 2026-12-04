import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A music item that represents an album.
 */
export class Album{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * The album artwork.
     */
    artwork: MusicKit.Artwork
    /**
     * The artist’s name.
     */
    artistName: Swift.String
    /**
     * The artist’s URL.
     */
    artistURL: Foundation.URL
    /**
     * The variants that indicate the quality of audio available for the album.
     */
    audioVariants: MusicKit.AudioVariant[]
    /**
     * The rating of the content.
     */
    contentRating: MusicKit.ContentRating
    /**
     * The copyright text for the album.
     */
    copyright: Swift.String
    /**
     * The notes about the album that appear in the Music app.
     */
    editorialNotes: MusicKit.EditorialNotes
    /**
     * The names of the album’s associated genres.
     */
    genreNames: Swift.String[]
    /**
     * A Boolean value that indicates whether the album is
 
an Apple Digital Master.
     */
    isAppleDigitalMaster: Swift.Bool
    /**
     * A Boolean value that indicates whether the album is a compilation.
     */
    isCompilation: Swift.Bool
    /**
     * A Boolean value that indicates whether the album is complete.
     */
    isComplete: Swift.Bool
    /**
     * A Boolean value that indicates whether the album consists of a single song.
     */
    isSingle: Swift.Bool
    /**
     * The date when the user last played the album on this device.
     */
    lastPlayedDate: Foundation.Date
    /**
     * The date when the user added the album to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * The parameters to use to play the tracks of the album.
     */
    playParameters: MusicKit.PlayParameters
    /**
     * The name of the album’s record label.
     */
    recordLabelName: Swift.String
    /**
     * The release date (or expected prerelease date) for the album.
     */
    releaseDate: Foundation.Date
    /**
     * The title of the album.
     */
    title: Swift.String
    /**
     * The number of tracks for the album.
     */
    trackCount: Swift.Int
    /**
     * The universal product code (UPC) for the album.
     */
    upc: Swift.String
    /**
     * The URL for the album.
     */
    url: Foundation.URL
    /**
     * The album’s associated artists.
     */
    artists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * The genres for the album.
     */
    genres: MusicKit.MusicItemCollection<MusicKit.Genre>
    /**
     * The tracks on the album.
     */
    tracks: MusicKit.MusicItemCollection<MusicKit.Track>
    /**
     * The record labels for the album.
     */
    recordLabels: MusicKit.MusicItemCollection<MusicKit.RecordLabel>
    /**
     * A collection of playlists that include tracks from the album.
     */
    appearsOn: MusicKit.MusicItemCollection<MusicKit.Playlist>
    /**
     * A collection of other versions of the album.
     */
    otherVersions: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * A collection of related albums.
     */
    relatedAlbums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * A collection of the album’s music videos.
     */
    relatedVideos: MusicKit.MusicItemCollection<MusicKit.MusicVideo>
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