import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A media player object that you use to revise the queue that’s currently playing.
 */
export class MPMusicPlayerApplicationController extends MediaPlayer.MPMusicPlayerController{
    /**
     * Changes the contents of the media items in the queue.
     * @paramLabel queueTransaction
     * @paramLabel completionHandler
     */
    perform(queueTransaction: (param0: (MediaPlayer.MPMusicPlayerControllerMutableQueue))=> void, completionHandler: (param0: [MediaPlayer.MPMusicPlayerControllerQueue, Error])=> void): void;
    /**
     * Changes the contents of the media items in the queue.
     * @paramLabel queueTransaction
     */
    perform(queueTransaction: (param0: (MediaPlayer.MPMusicPlayerControllerMutableQueue))=> void): MediaPlayer.MPMusicPlayerControllerQueue;
}