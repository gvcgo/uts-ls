import * as MusicKit from 'MusicKit';

/**
 * A partially type-erased identifier for a music item property
 
from a concrete root type to any resulting value type.
 */
export class PartialMusicProperty<Root> extends MusicKit.AnyMusicProperty{
    /**
     * An identifier for the relationship property that returns
 
the associated playlists for the radio show.
     */
    static playlists: MusicKit.MusicRelationshipProperty<MusicKit.Curator, MusicKit.Playlist>
    /**
     * An identifier for the association property that returns
 
a collection of the most recent releases for the record label.
     */
    static latestReleases: MusicKit.MusicRelationshipProperty<MusicKit.RecordLabel, MusicKit.Album>
    /**
     * An identifier for the association property that returns
 
a collection of top releases for the record label.
     */
    static topReleases: MusicKit.MusicRelationshipProperty<MusicKit.RecordLabel, MusicKit.Album>
    /**
     * An identifier for the relationship property that returns
 
the associated playlists for the radio show.
     */
    static playlists: MusicKit.MusicRelationshipProperty<MusicKit.RadioShow, MusicKit.Playlist>
    /**
     * An identifier for the extended attribute property that returns
 
the artist’s URL.
     */
    static artistURL: MusicKit.MusicExtendedAttributeProperty<MusicKit.MusicVideo, Foundation.URL>
    /**
     * An identifier of the relationship property that returns
 
the associated albums for the music video.
     */
    static albums: MusicKit.MusicRelationshipProperty<MusicKit.MusicVideo, MusicKit.Album>
    /**
     * An identifier of the relationship property that returns
 
the associated artists for the music video.
     */
    static artists: MusicKit.MusicRelationshipProperty<MusicKit.MusicVideo, MusicKit.Artist>
    /**
     * An identifier for the relationship property that returns
 
the genres for the album.
     */
    static genres: MusicKit.MusicRelationshipProperty<MusicKit.MusicVideo, MusicKit.Genre>
    /**
     * An identifier of the relationship property that returns
 
the associated songs for the music video.
     */
    static songs: MusicKit.MusicRelationshipProperty<MusicKit.MusicVideo, MusicKit.Song>
    /**
     * An identifier of the association property that returns
 
a collection of additional music videos by the artist.
     */
    static moreByArtist: MusicKit.MusicRelationshipProperty<MusicKit.MusicVideo, MusicKit.MusicVideo>
    /**
     * A identifier of the association property that returns
 
a collection of music videos in the same genre as this music video.
     */
    static moreInGenre: MusicKit.MusicRelationshipProperty<MusicKit.MusicVideo, MusicKit.MusicVideo>
    /**
     * An identifier of the relationship property that returns
 
the associated albums for the music video.
     */
    static albums: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Album>
    /**
     * An identifier for the relationship property that returns
 
the genres for the album.
     */
    static genres: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Genre>
    /**
     * An identifier for the relationship property that returns
 
the song’s associated music videos.
     */
    static musicVideos: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.MusicVideo>
    /**
     * An identifier for the relationship property that returns
 
the associated playlists for the radio show.
     */
    static playlists: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Playlist>
    /**
     * An identifier for the relationship property that returns
 
the associated station for the artist.
     */
    static station: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Station>
    /**
     * An identifier for the association property that returns
 
a collection of albums from other artists that this artist appears on.
     */
    static appearsOnAlbums: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Album>
    /**
     * An identifier for the association property that returns
 
a collection of compilation albums that include tracks by the artist.
     */
    static compilationAlbums: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Album>
    /**
     * An identifier for the association property that returns
 
a collection of featured albums for the artist.
     */
    static featuredAlbums: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Album>
    /**
     * An identifier for the association property that returns
 
a collection of the artist’s playlists.
     */
    static featuredPlaylists: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Playlist>
    /**
     * An identifier for the association property that returns
 
a collection of the artist’s full-release albums.
     */
    static fullAlbums: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Album>
    /**
     * An identifier for the association property that returns
 
the artist’s most recent album.
     */
    static latestRelease: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Album>
    /**
     * An identifier for the association property that returns
 
a collection of the artist’s live albums.
     */
    static liveAlbums: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Album>
    /**
     * An identifier for the association property that returns
 
a collection of artists similar to this artist.
     */
    static similarArtists: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Artist>
    /**
     * An identifier of the association property that returns
 
a collection of the artist’s albums in the 
 category.
     */
    static singles: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Album>
    /**
     * An identifier for the association property that returns
 
a collection of the artist’s top music videos.
     */
    static topMusicVideos: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.MusicVideo>
    /**
     * An identifier for the association property that returns
 
a collection of the artist’s top songs.
     */
    static topSongs: MusicKit.MusicRelationshipProperty<MusicKit.Artist, MusicKit.Song>
    /**
     * An identifier for the relationship property that returns
 
the tracks on the album.
     */
    static tracks: MusicKit.MusicRelationshipProperty<MusicKit.Playlist, MusicKit.Track>
    /**
     * An identifier for the association property that returns
 
a collection of featured artists for this playlist.
     */
    static featuredArtists: MusicKit.MusicRelationshipProperty<MusicKit.Playlist, MusicKit.Artist>
    /**
     * An identifier for the association property that returns
 
a collection of additional playlists by the same curator.
     */
    static moreByCurator: MusicKit.MusicRelationshipProperty<MusicKit.Playlist, MusicKit.Playlist>
    /**
     * An identifier for the extended attribute property that returns
 
the playlist’s associated curator.
     */
    static curator: MusicKit.MusicRelationshipProperty<MusicKit.Playlist, MusicKit.Curator>
    /**
     * An identifier for the relationship property that returns
 
the entries in the playlist.
     */
    static entries: MusicKit.MusicRelationshipProperty<MusicKit.Playlist, MusicKit.Playlist.Entry>
    /**
     * An identifier for the extended attribute property that returns
 
the playlist’s associated radio show.
     */
    static radioShow: MusicKit.MusicRelationshipProperty<MusicKit.Playlist, MusicKit.RadioShow>
    /**
     * An identifier for the extended attribute property that returns
 
the artist’s URL.
     */
    static artistURL: MusicKit.MusicExtendedAttributeProperty<MusicKit.Song, Foundation.URL>
    /**
     * An identifier of the relationship property that returns
 
the associated albums for the music video.
     */
    static albums: MusicKit.MusicRelationshipProperty<MusicKit.Song, MusicKit.Album>
    /**
     * An identifier of the relationship property that returns
 
the associated artists for the music video.
     */
    static artists: MusicKit.MusicRelationshipProperty<MusicKit.Song, MusicKit.Artist>
    /**
     * An identifier for the relationship property that returns
 
the genres for the album.
     */
    static genres: MusicKit.MusicRelationshipProperty<MusicKit.Song, MusicKit.Genre>
    /**
     * An identifier for the relationship property that returns
 
the associated station for the artist.
     */
    static station: MusicKit.MusicRelationshipProperty<MusicKit.Song, MusicKit.Station>
    /**
     * An identifier for the relationship property that returns
 
the song’s composers.
     */
    static composers: MusicKit.MusicRelationshipProperty<MusicKit.Song, MusicKit.Artist>
    /**
     * An identifier for the relationship property that returns
 
the song’s associated music videos.
     */
    static musicVideos: MusicKit.MusicRelationshipProperty<MusicKit.Song, MusicKit.MusicVideo>
    /**
     * An identifier for the extended attribute property that returns
 
the audio variants for the album.
     */
    static audioVariants: MusicKit.MusicExtendedAttributeProperty<MusicKit.Song>
    /**
     * An identifier for the extended attribute property that returns
 
the artist’s URL.
     */
    static artistURL: MusicKit.MusicExtendedAttributeProperty<MusicKit.Album, Foundation.URL>
    /**
     * An identifier of the relationship property that returns
 
the associated artists for the music video.
     */
    static artists: MusicKit.MusicRelationshipProperty<MusicKit.Album, MusicKit.Artist>
    /**
     * An identifier for the relationship property that returns
 
the genres for the album.
     */
    static genres: MusicKit.MusicRelationshipProperty<MusicKit.Album, MusicKit.Genre>
    /**
     * An identifier for the relationship property that returns
 
the tracks on the album.
     */
    static tracks: MusicKit.MusicRelationshipProperty<MusicKit.Album, MusicKit.Track>
    /**
     * An identifier for the relationship property that returns
 
the record labels for the album.
     */
    static recordLabels: MusicKit.MusicRelationshipProperty<MusicKit.Album, MusicKit.RecordLabel>
    /**
     * An identifier for the association property that returns
 
a collection of playlists that include tracks from the album.
     */
    static appearsOn: MusicKit.MusicRelationshipProperty<MusicKit.Album, MusicKit.Playlist>
    /**
     * An identifier for the association property that returns
 
a collection of other versions of the album.
     */
    static otherVersions: MusicKit.MusicRelationshipProperty<MusicKit.Album, MusicKit.Album>
    /**
     * An identifier for the association property that returns
 
a collection of related albums.
     */
    static relatedAlbums: MusicKit.MusicRelationshipProperty<MusicKit.Album, MusicKit.Album>
    /**
     * An identifier for the association property that returns
 
a collection of related music videos for the album.
     */
    static relatedVideos: MusicKit.MusicRelationshipProperty<MusicKit.Album, MusicKit.MusicVideo>
    /**
     * An identifier for the extended attribute property that returns
 
the audio variants for the album.
     */
    static audioVariants: MusicKit.MusicExtendedAttributeProperty<MusicKit.Album>
}