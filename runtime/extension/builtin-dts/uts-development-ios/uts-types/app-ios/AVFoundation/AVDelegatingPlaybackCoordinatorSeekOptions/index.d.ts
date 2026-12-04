import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * Constants that define seek options.
 */
export class AVDelegatingPlaybackCoordinatorSeekOptions{
    /**
     * Creates a rate change option with a string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option that Indicates that the coordinator needs to resume playback as soon as possible, regardless of other participant’s readiness or suspensions.
     */
    static resumeImmediately: AVFoundation.AVDelegatingPlaybackCoordinatorSeekOptions
}