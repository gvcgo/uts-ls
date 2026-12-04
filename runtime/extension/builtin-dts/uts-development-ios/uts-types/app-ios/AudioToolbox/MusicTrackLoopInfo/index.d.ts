import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Supports control of the looping behavior of a music track.
 */
export class MusicTrackLoopInfo{
    /**
     * Initializes the music track loop information.
     */
    constructor();
    /**
     * Initializes the music track loop information.
     * @paramLabel loopDuration
     * @paramLabel numberOfLoops
     */
    constructor(loopDuration: Swift.Double, numberOfLoops: Swift.Int32);
}