import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * Constants that define rate change options.
 */
export class AVDelegatingPlaybackCoordinatorRateChangeOptions{
    /**
     * Creates a rate change option with a string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Indicates that the coordinator should begin playback as soon as possible, regardless of other participant’s readiness or suspensions.
     */
    static playImmediately: AVFoundation.AVDelegatingPlaybackCoordinatorRateChangeOptions
}