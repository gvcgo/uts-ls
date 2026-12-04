import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Foundation from 'Foundation';

/**
 * An object that responds to requests to change the playback rate of the item being played.
 */
export class MPChangePlaybackRateCommand extends MediaPlayer.MPRemoteCommand{
    /**
     * The supported playback rates for a media item.
     */
    supportedPlaybackRates: Foundation.NSNumber[]
}