import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An object used to play audio media items from the device's Music app library.
 */
export class MPMusicPlayerController extends ObjectiveC.NSObject{
    /**
     * Returns the application music player.
     */
    static applicationMusicPlayer: MediaPlayer.MPMusicPlayerController
    /**
     * Returns the application queue music player.
     */
    static applicationQueuePlayer: MediaPlayer.MPMusicPlayerApplicationController
    /**
     * Returns the system music player, which controls the Music app’s state.
     */
    static systemMusicPlayer: MediaPlayer.MPMusicPlayerController
    /**
     * The current playback state of the music player.
     */
    playbackState: MediaPlayer.MPMusicPlaybackState
    /**
     * The current repeat mode of the music player.
     */
    repeatMode: MediaPlayer.MPMusicRepeatMode
    /**
     * The current shuffle mode of the music player.
     */
    shuffleMode: MediaPlayer.MPMusicShuffleMode
    /**
     * The currently-playing media item, or the media item, within a queue, that you have designated to begin playback with.
     */
    nowPlayingItem: MediaPlayer.MPMediaItem
    /**
     * The index of the now playing item in the current playback queue.
     */
    indexOfNowPlayingItem: Swift.Int
    /**
     * Sets a music player's playback queue using with media items identified by the store identifiers.
     * @paramLabel with
     */
    setQueue(_with: MediaPlayer.MPMediaQuery): void;
    /**
     * Sets a music player's playback queue using with media items identified by the store identifiers.
     * @paramLabel with
     */
    setQueue(_with: MediaPlayer.MPMediaItemCollection): void;
    /**
     * Sets a music player's playback queue using with media items identified by the store identifiers.
     * @paramLabel with
     */
    setQueue(_with: Swift.String[]): void;
    /**
     * Sets a music player's playback queue using with media items identified by the store identifiers.
     * @paramLabel with
     */
    setQueue(_with: MediaPlayer.MPMusicPlayerQueueDescriptor): void;
    /**
     * Inserts the media items defined by the queue descriptor into the current queue immediately after the currently playing media item.
     * @paramLabel _
     */
    prepend(param1: MediaPlayer.MPMusicPlayerQueueDescriptor): void;
    /**
     * Inserts the media items defined by the queue descriptor after the last media item in the current queue.
     * @paramLabel _
     */
    append(param1: MediaPlayer.MPMusicPlayerQueueDescriptor): void;
    /**
     * Prepares a music player for playback.
     * @paramLabel completionHandler
     */
    prepareToPlay(completionHandler: (param0: (Error))=> void): void;
    /**
     * Prepares a music player for playback.
     */
    prepareToPlay(): void;
    /**
     * Starts playback of the next media item in the playback queue; or, the music player is not playing, designates the next media item as the next to be played.
     */
    skipToNextItem(): void;
    /**
     * Restarts playback at the beginning of the currently playing media item.
     */
    skipToBeginning(): void;
    /**
     * Starts playback of the previous media item in the playback queue; or, the music player is not playing, designates the previous media item as the next to be played.
     */
    skipToPreviousItem(): void;
    /**
     * Starts the generation of playback notifications.
     */
    beginGeneratingPlaybackNotifications(): void;
    /**
     * Ends the generation of playback notifications.
     */
    endGeneratingPlaybackNotifications(): void;
    /**
     * Returns the iPod music player, which controls the iPod app’s state.
     */
    static iPodMusicPlayer: MediaPlayer.MPMusicPlayerController
}