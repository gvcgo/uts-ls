import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An event requesting a change in the shuffle mode.
 */
export class MPChangeShuffleModeCommandEvent extends MediaPlayer.MPRemoteCommandEvent{
    /**
     * The shuffle type used when fulfilling the event request.
     */
    shuffleType: MediaPlayer.MPShuffleType
    /**
     * A Boolean value that indicates whether the shuffle mode is preserved between playback sessions.
     */
    preservesShuffleMode: Swift.Bool
    constructor();
}