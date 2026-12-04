import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An algorithm used to set the audio pitch as the rate changes.
 */
export class AVAudioTimePitchAlgorithm{
    /**
     * Creates a new time pitch algorithm with a string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A low-quality and very low computationally intensive pitch algorithm.
     */
    static lowQualityZeroLatency: AVFoundation.AVAudioTimePitchAlgorithm
    /**
     * A modest quality time pitch algorithm that’s suitable for voice.
     */
    static timeDomain: AVFoundation.AVAudioTimePitchAlgorithm
    /**
     * A highest-quality time pitch algorithm that’s suitable for music.
     */
    static spectral: AVFoundation.AVAudioTimePitchAlgorithm
    /**
     * A high-quality time pitch algorithm that doesn’t perform pitch correction.
     */
    static varispeed: AVFoundation.AVAudioTimePitchAlgorithm
}