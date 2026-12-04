import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A set of properties and methods used to modify how items are played, based on play parameters returned from 
 API results.
 */
export class MPMusicPlayerPlayParametersQueueDescriptor extends MediaPlayer.MPMusicPlayerQueueDescriptor{
    /**
     * Creates a new queue descriptor using the designated queue of play parameters.
     * @paramLabel playParametersQueue
     */
    constructor(playParametersQueue: MediaPlayer.MPMusicPlayerPlayParameters[]);
    /**
     * An array containing the play parameters returned from querying MusicKit.
     */
    playParametersQueue: MediaPlayer.MPMusicPlayerPlayParameters[]
    /**
     * The item identified by the play parameters that is to be played first.
     */
    startItemPlayParameters: MediaPlayer.MPMusicPlayerPlayParameters
    /**
     * Sets the time the item with the associated play parameters is to start playing.
     * @paramLabel _
     * @paramLabel forItemWith
     */
    setStartTime(param1: Swift.Double, forItemWith: MediaPlayer.MPMusicPlayerPlayParameters): void;
    /**
     * Sets the time the item with the associated play parameters is to stop playing.
     * @paramLabel _
     * @paramLabel forItemWith
     */
    setEndTime(param1: Swift.Double, forItemWith: MediaPlayer.MPMusicPlayerPlayParameters): void;
}