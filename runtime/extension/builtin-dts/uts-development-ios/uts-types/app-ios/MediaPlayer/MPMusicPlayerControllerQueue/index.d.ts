import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An immutable queue containing the media items to play.
 */
export class MPMusicPlayerControllerQueue extends ObjectiveC.NSObject{
    /**
     * The media items in the queue.
     */
    items: MediaPlayer.MPMediaItem[]
}