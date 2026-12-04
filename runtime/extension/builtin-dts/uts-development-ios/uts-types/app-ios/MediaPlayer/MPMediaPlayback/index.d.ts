import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A protocol that defines the interface for controlling audio media playback. 
 */
export interface MPMediaPlayback<MPMediaPlayback>{
    /**
     * Prepares a media player for playback.
     */
    prepareToPlay<MPMediaPlayback>(): void;
    /**
     * A Boolean value indicating whether a media player is ready to play.
     */
    isPreparedToPlay: Swift.Bool
    /**
     * Initiates playback of the current item.
     */
    play<MPMediaPlayback>(): void;
    /**
     * Pauses playback of the current item. 
     */
    pause<MPMediaPlayback>(): void;
    /**
     * Ends playback of the current item.
     */
    stop<MPMediaPlayback>(): void;
    /**
     * The current position of the playhead. 
     */
    currentPlaybackTime: Swift.Double
    /**
     * The current playback rate for the player.
     */
    currentPlaybackRate: Swift.Float
    /**
     * Begins seeking forward through the media content.
     */
    beginSeekingForward<MPMediaPlayback>(): void;
    /**
     * Begins seeking backward through the media content.
     */
    beginSeekingBackward<MPMediaPlayback>(): void;
    /**
     * Ends forward and backward seeking through the media content.
     */
    endSeeking<MPMediaPlayback>(): void;
}