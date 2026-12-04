import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An event requesting that the player seek to a new position.
 */
export class MPSeekCommandEvent extends MediaPlayer.MPRemoteCommandEvent{
    /**
     * The type of seek command event
     */
    type: MediaPlayer.MPSeekCommandEventType
    constructor();
}