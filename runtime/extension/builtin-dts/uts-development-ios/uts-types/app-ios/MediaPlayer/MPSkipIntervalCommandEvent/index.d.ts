import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * An event requesting a change in the current skip interval.
 */
export class MPSkipIntervalCommandEvent extends MediaPlayer.MPRemoteCommandEvent{
    /**
     * The chosen interval, in seconds, for the skip command event.
     */
    interval: Swift.Double
    constructor();
}