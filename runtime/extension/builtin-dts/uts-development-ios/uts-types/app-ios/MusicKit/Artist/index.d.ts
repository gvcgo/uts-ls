import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A music item that represents an artist.
 */
export class Artist{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * The artist artwork.
     */
    artwork: MusicKit.Artwork
    /**
     * The notes about the artist that appear in the Music catalog.
     */
    editorialNotes: MusicKit.EditorialNotes
    /**
     * The names of this artist’s associated genres.
     */
    genreNames: Swift.String[]
    /**
     * The date when the user added the artist to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * The name of the artist.
     */
    name: Swift.String
    /**
     * The URL for the artist.
     */
    url: Foundation.URL
    /**
     * The artist’s associated albums.
     */
    albums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * The artist’s associated genres.
     */
    genres: MusicKit.MusicItemCollection<MusicKit.Genre>
    /**
     * The artist’s associated music videos.
     */
    musicVideos: MusicKit.MusicItemCollection<MusicKit.MusicVideo>
    /**
     * The artist’s associated playlists.
     */
    playlists: MusicKit.MusicItemCollection<MusicKit.Playlist>
    /**
     * The artist’s associated station.
     */
    station: MusicKit.Station
    /**
     * A collection of albums from other artists that this artist appears on.
     */
    appearsOnAlbums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * A collection of compilation albums that include tracks by the artist.
     */
    compilationAlbums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * A collection of featured albums of the artist.
     */
    featuredAlbums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * A collection of the artist’s associated playlists.
     */
    featuredPlaylists: MusicKit.MusicItemCollection<MusicKit.Playlist>
    /**
     * A collection of the artist’s full-release albums.
     */
    fullAlbums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * The artist’s most recent album.
     */
    latestRelease: MusicKit.Album
    /**
     * A collection of the artist’s live albums.
     */
    liveAlbums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * A collection of artists similar to this artist.
     */
    similarArtists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * A collection of the artist’s associated albums in the 
 category.
     */
    singles: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * A collection of the artist’s top music videos.
     */
    topMusicVideos: MusicKit.MusicItemCollection<MusicKit.MusicVideo>
    /**
     * A collection of the artist’s top songs.
     */
    topSongs: MusicKit.MusicItemCollection<MusicKit.Song>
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