import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Foundation from 'Foundation';

/**
 * An object that defines the skip intervals for the player.
 */
export class MPSkipIntervalCommand extends MediaPlayer.MPRemoteCommand{
    /**
     * The available skip intervals, in seconds, for a media item.
     */
    preferredIntervals: Foundation.NSNumber[]
}