import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * An event requesting a change in the playback position.
 */
export class MPChangePlaybackPositionCommandEvent extends MediaPlayer.MPRemoteCommandEvent{
    /**
     * The playback position used when setting the current time of the player.
     */
    positionTime: Swift.Double
    constructor();
}