import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * An event requesting a change in the playback rate.
 */
export class MPChangePlaybackRateCommandEvent extends MediaPlayer.MPRemoteCommandEvent{
    /**
     * The chosen playback rate for the command event.
     */
    playbackRate: Swift.Float
    constructor();
}