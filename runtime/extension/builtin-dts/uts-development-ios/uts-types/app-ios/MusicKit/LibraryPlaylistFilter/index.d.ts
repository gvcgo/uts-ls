import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface LibraryPlaylistFilter{
    /**
     * The unique identifier for the playlist.
     */
    id: MusicKit.MusicItemID
    /**
     * The name of the playlist.
     */
    name: Swift.String
}