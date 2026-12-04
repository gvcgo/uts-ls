import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that plays a sequence of player items.
 */
export class AVQueuePlayer extends AVFoundation.AVPlayer{
    /**
     * Creates an object that plays a queue of items.
     * @paramLabel items
     */
    constructor(items: AVFoundation.AVPlayerItem[]);
    /**
     * Returns an array of the currently enqueued items.
     */
    items(): AVFoundation.AVPlayerItem[];
    /**
     * Ends playback of the current item and starts playback of the next item in the player’s queue.
     */
    advanceToNextItem(): void;
    /**
     * Returns a Boolean value that indicates whether you can insert a player item into the player’s queue.
     * @paramLabel _
     * @paramLabel after
     */
    canInsert(param1: AVFoundation.AVPlayerItem, after: AVFoundation.AVPlayerItem): Swift.Bool;
    /**
     * Inserts a player item after another player item in the queue.
     * @paramLabel _
     * @paramLabel after
     */
    insert(param1: AVFoundation.AVPlayerItem, after: AVFoundation.AVPlayerItem): void;
    /**
     * Removes a given player item from the queue.
     * @paramLabel _
     */
    remove(param1: AVFoundation.AVPlayerItem): void;
    /**
     * Removes all player items from the queue.
     */
    removeAllItems(): void;
    /**
     * Creates an object that plays a queue of items.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Creates an object that plays a queue of items.
     * @paramLabel playerItem
     */
    constructor(playerItem: AVFoundation.AVPlayerItem);
    /**
     * Creates an object that plays a queue of items.
     */
    constructor();
}