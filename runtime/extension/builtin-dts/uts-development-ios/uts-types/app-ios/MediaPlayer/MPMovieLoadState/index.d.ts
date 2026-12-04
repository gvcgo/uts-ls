import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * Constants describing the network load state of the movie player.
 */
export class MPMovieLoadState{
    /**
     * Creates a new instance with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static playable: MediaPlayer.MPMovieLoadState
    static playthroughOK: MediaPlayer.MPMovieLoadState
    static stalled: MediaPlayer.MPMovieLoadState
}