import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * The types of content available in the movie file.
 */
export class MPMovieMediaTypeMask{
    /**
     * Creates a new instance with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static video: MediaPlayer.MPMovieMediaTypeMask
    static audio: MediaPlayer.MPMovieMediaTypeMask
}