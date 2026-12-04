import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * Constants that describe a video variant’s dynamic range.
 */
export class AVVideoRange{
    /**
     * Creates a video range with a string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Indicates standard-dynamic-range (SDR) video.
     */
    static sdr: AVFoundation.AVVideoRange
    /**
     * Indicates Hybrid-Log Gamma (HLG) high-dynamic-range video.
     */
    static hlg: AVFoundation.AVVideoRange
    /**
     * Indicates Perceptual Quantizer (PQ) high-dynamic-range video.
     */
    static pq: AVFoundation.AVVideoRange
}