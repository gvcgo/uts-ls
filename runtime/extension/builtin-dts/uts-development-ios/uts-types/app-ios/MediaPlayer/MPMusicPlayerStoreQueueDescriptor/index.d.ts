import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A set of properties and methods used to modify items, based on their store identifier, in the player’s queue.
 */
export class MPMusicPlayerStoreQueueDescriptor extends MediaPlayer.MPMusicPlayerQueueDescriptor{
    /**
     * Creates a new queue descriptor using the designated store identifiers.
     * @paramLabel storeIDs
     */
    constructor(storeIDs: Swift.String[]);
    /**
     * An array containing the store identifiers found by the query used to create the queue descriptor.
     */
    storeIDs: Swift.String[]
    /**
     * The item identified by the store identifier that will be played first.
     */
    startItemID: Swift.String
    /**
     * Sets the time the designated store item is to start playing.
     * @paramLabel _
     * @paramLabel forItemWithStoreID
     */
    setStartTime(param1: Swift.Double, forItemWithStoreID: Swift.String): void;
    /**
     * Sets the time the designated store item is to stop playing.
     * @paramLabel _
     * @paramLabel forItemWithStoreID
     */
    setEndTime(param1: Swift.Double, forItemWithStoreID: Swift.String): void;
}