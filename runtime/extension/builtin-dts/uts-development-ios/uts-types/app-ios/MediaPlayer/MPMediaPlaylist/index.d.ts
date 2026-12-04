import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * A playable collection of related media items.
 */
export class MPMediaPlaylist extends MediaPlayer.MPMediaItemCollection{
    /**
     * The persistent identifier for the playlist.
     */
    persistentID: Swift.UInt64
    /**
     * The cloud identifier for the playlist.
     */
    cloudGlobalID: Swift.String
    /**
     * The name of the playlist.
     */
    name: Swift.String
    /**
     * The attributes associated with the playlist
     */
    playlistAttributes: MediaPlayer.MPMediaPlaylistAttribute
    /**
     * The items seeded to generate the playlist; applies only to Genius playlists.
     */
    seedItems: MediaPlayer.MPMediaItem[]
    /**
     * User supplied text that describes the playlist.
     */
    descriptionText: Swift.String
    /**
     * App defined display name for the playlist.
     */
    authorDisplayName: Swift.String
    /**
     * Adds the item associated with the product identifier to the end of the playlist.
     * @paramLabel withProductID
     * @paramLabel completionHandler
     */
    addItem(withProductID: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds the item associated with the product identifier to the end of the playlist.
     * @paramLabel withProductID
     */
    addItem(withProductID: Swift.String): void;
    /**
     * Adds an array of media items to the end of the playlist.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    add(param1: MediaPlayer.MPMediaItem[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds an array of media items to the end of the playlist.
     * @paramLabel _
     */
    add(param1: MediaPlayer.MPMediaItem[]): void;
    /**
     * @paramLabel items
     */
    constructor(items: MediaPlayer.MPMediaItem[]);
    constructor();
}