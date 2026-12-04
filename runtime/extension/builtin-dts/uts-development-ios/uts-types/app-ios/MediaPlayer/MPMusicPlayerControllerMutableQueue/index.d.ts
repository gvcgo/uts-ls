import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A mutable queue containing the media items to play.
 */
export class MPMusicPlayerControllerMutableQueue extends MediaPlayer.MPMusicPlayerControllerQueue{
    /**
     * Inserts a modified queue after the designated media item.
     * @paramLabel _
     * @paramLabel after
     */
    insert(param1: MediaPlayer.MPMusicPlayerQueueDescriptor, after: MediaPlayer.MPMediaItem): void;
    /**
     * Removes a media item from the music player's queue.
     * @paramLabel _
     */
    remove(param1: MediaPlayer.MPMediaItem): void;
}