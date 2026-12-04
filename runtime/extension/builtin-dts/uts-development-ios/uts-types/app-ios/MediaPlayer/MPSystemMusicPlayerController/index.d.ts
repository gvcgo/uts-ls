import * as MediaPlayer from 'MediaPlayer';

/**
 * A protocol for playing videos in the Music app.
 */
export interface MPSystemMusicPlayerController<MPSystemMusicPlayerController> extends NSObjectProtocol{
    /**
     * Opens the Music app and plays the designated videos.
     * @paramLabel _
     */
    openToPlay<MPSystemMusicPlayerController>(param1: MediaPlayer.MPMusicPlayerQueueDescriptor): void;
}