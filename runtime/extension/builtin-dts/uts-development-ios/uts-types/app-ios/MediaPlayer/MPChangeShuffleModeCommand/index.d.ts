import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An object that responds to requests to change the current shuffle mode used during playback.
 */
export class MPChangeShuffleModeCommand extends MediaPlayer.MPRemoteCommand{
    /**
     * The current shuffle mode for a media item.
     */
    currentShuffleType: MediaPlayer.MPShuffleType
}