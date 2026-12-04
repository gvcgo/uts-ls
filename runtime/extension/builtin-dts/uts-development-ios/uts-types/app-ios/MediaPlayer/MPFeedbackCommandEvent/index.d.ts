import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * An event requesting a change in the feedback setting.
 */
export class MPFeedbackCommandEvent extends MediaPlayer.MPRemoteCommandEvent{
    /**
     * A Boolean value that indicates whether an app should perform a negative command appropriate to the target.
     */
    isNegative: Swift.Bool
    constructor();
}