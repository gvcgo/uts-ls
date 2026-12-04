import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * An event requesting a change in the rating.
 */
export class MPRatingCommandEvent extends MediaPlayer.MPRemoteCommandEvent{
    /**
     * The rating for the command event.
     */
    rating: Swift.Float
    constructor();
}