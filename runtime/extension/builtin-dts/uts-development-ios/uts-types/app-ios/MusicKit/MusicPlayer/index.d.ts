export * from "./State"
export * from "./ShuffleMode"
export * from "./RepeatMode"
export * from "./PlaybackStatus"
export * from "./Queue"

import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * An object your app uses to play music.
 */
export class MusicPlayer{
    /**
     * An object that exposes the observable properties of the music player.
     */
    state: MusicKit.MusicPlayer.State
    /**
     * A Boolean value that indicates whether a music player is ready to play.
     */
    isPreparedToPlay: Swift.Bool
    /**
     * Prepares the current queue for playback, interrupting any active
 
(nonmixable) audio sessions.
     */
    prepareToPlay(): void;
    /**
     * Initiates playback from the current queue.
     */
    play(): void;
    /**
     * Pauses playback of the current entry.
     */
    pause(): void;
    /**
     * Ends playback of the current entry.
     */
    stop(): void;
    /**
     * The current playback time, in seconds, of the current entry.
     */
    playbackTime: Swift.Double
    /**
     * Begins seeking forward through the music content.
     */
    beginSeekingForward(): void;
    /**
     * Begins seeking backward through the music content.
     */
    beginSeekingBackward(): void;
    /**
     * Ends forward and backward seeking through the music content.
     */
    endSeeking(): void;
    /**
     * Starts playback of the next entry in the playback queue.
     */
    skipToNextEntry(): void;
    /**
     * Restarts playback at the beginning of the currently playing entry.
     */
    restartCurrentEntry(): void;
    /**
     * Starts playback of the previous entry in the playback queue.
     */
    skipToPreviousEntry(): void;
}