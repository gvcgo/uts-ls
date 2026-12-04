import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An event requesting a change in the repeat mode.
 */
export class MPChangeRepeatModeCommandEvent extends MediaPlayer.MPRemoteCommandEvent{
    /**
     * The repeat type used when fulfilling the event request.
     */
    repeatType: MediaPlayer.MPRepeatType
    /**
     * A Boolean value that indicates whether the chosen repeat mode is preserved between playback sessions.
     */
    preservesRepeatMode: Swift.Bool
    constructor();
}