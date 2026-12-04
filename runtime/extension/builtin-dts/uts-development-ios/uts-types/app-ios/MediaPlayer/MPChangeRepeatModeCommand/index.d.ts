import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An object that responds to requests to change the current repeat mode used during playback.
 */
export class MPChangeRepeatModeCommand extends MediaPlayer.MPRemoteCommand{
    /**
     * The current repeat option for a media item.
     */
    currentRepeatType: MediaPlayer.MPRepeatType
}