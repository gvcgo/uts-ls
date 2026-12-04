export * from "./Error"

import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * An object your app uses to access the user’s music library.
 */
export class MusicLibrary{
    /**
     * A shared object that allows your app to modify the user’s music library.
     */
    static shared: MusicKit.MusicLibrary
    /**
     * @paramLabel _
     */
    add<MusicItemType>(param1: MusicItemType): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    add<MusicItemType>(param1: MusicItemType, to: MusicKit.Playlist): MusicKit.Playlist;
    /**
     * Creates a playlist in the user’s music library.
     * @paramLabel name
     * @paramLabel description
     * @paramLabel authorDisplayName
     */
    createPlaylist(name: Swift.String, description: Swift.String, authorDisplayName: Swift.String): MusicKit.Playlist;
    /**
     * Creates a playlist in the user’s music library.
     * @paramLabel name
     * @paramLabel description
     * @paramLabel authorDisplayName
     * @paramLabel items
     */
    createPlaylist<S, MusicPlaylistAddableType = S.Element>(name: Swift.String, description: Swift.String, authorDisplayName: Swift.String, items: S): MusicKit.Playlist;
    /**
     * Edits a playlist that your app has created.
     * @paramLabel _
     * @paramLabel name
     * @paramLabel description
     * @paramLabel authorDisplayName
     */
    edit(param1: MusicKit.Playlist, name: Swift.String, description: Swift.String, authorDisplayName: Swift.String): MusicKit.Playlist;
    /**
     * Edits a playlist that your app has created.
     * @paramLabel _
     * @paramLabel name
     * @paramLabel description
     * @paramLabel authorDisplayName
     * @paramLabel items
     */
    edit<S, MusicPlaylistAddableType = S.Element>(param1: MusicKit.Playlist, name: Swift.String, description: Swift.String, authorDisplayName: Swift.String, items: S): MusicKit.Playlist;
}