import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A set of properties and methods used to modify audio media items in the player’s media queue.
 */
export class MPMusicPlayerMediaItemQueueDescriptor extends MediaPlayer.MPMusicPlayerQueueDescriptor{
    /**
     * Creates a new queue descriptor using the designated query.
     * @paramLabel query
     */
    constructor(query: MediaPlayer.MPMediaQuery);
    /**
     * Creates a new queue descriptor using the designated query.
     * @paramLabel itemCollection
     */
    constructor(itemCollection: MediaPlayer.MPMediaItemCollection);
    /**
     * Contains the media items found by the query used to create the queue descriptor.
     */
    query: MediaPlayer.MPMediaQuery
    /**
     * Contains the media item collection used to create the queue descriptor.
     */
    itemCollection: MediaPlayer.MPMediaItemCollection
    /**
     * Designates the media item that will be played first.
     */
    startItem: MediaPlayer.MPMediaItem
    /**
     * The time the designated media item is to start playing.
     * @paramLabel _
     * @paramLabel for
     */
    setStartTime(param1: Swift.Double, _for: MediaPlayer.MPMediaItem): void;
    /**
     * The time the designated media item is to stop playing.
     * @paramLabel _
     * @paramLabel for
     */
    setEndTime(param1: Swift.Double, _for: MediaPlayer.MPMediaItem): void;
}