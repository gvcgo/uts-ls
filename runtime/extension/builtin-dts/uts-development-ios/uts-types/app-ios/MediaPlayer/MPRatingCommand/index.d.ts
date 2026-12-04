import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * An object that provides a detailed rating for the item being played.
 */
export class MPRatingCommand extends MediaPlayer.MPRemoteCommand{
    /**
     * The minimum rating for a command.
     */
    minimumRating: Swift.Float
    /**
     * The maximum rating for a command.
     */
    maximumRating: Swift.Float
}