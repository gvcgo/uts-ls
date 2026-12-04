import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A sorted set of media items from the media library.
 */
export class MPMediaItemCollection extends MediaPlayer.MPMediaEntity{
    /**
     * Initializes a media item collection with an array of media items.
     * @paramLabel items
     */
    constructor(items: MediaPlayer.MPMediaItem[]);
    /**
     * The media items in a media item collection.
     */
    items: MediaPlayer.MPMediaItem[]
    /**
     * A media item whose properties are representative of the other media items in a collection.
     */
    representativeItem: MediaPlayer.MPMediaItem
    /**
     * The number of media items in a collection.
     */
    count: Swift.Int
    /**
     * The types of the media items in a collection.
     */
    mediaTypes: MediaPlayer.MPMediaType
    /**
     * Initializes a media item collection with an array of media items.
     */
    constructor();
}