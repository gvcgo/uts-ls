import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines the spatialization formats that a player item supports.
 */
export class AVAudioSpatializationFormats{
    /**
     * Initializes a format with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A value that indicates the player item only supports mono and stereo layouts for audio spatialization.
     */
    static monoAndStereo: AVFoundation.AVAudioSpatializationFormats
    /**
     * A value that indicates the player item only supports multichannel layouts for audio spatialization.
     */
    static multichannel: AVFoundation.AVAudioSpatializationFormats
    /**
     * A value that indicates the player item supports mono, stereo, and multichannel layouts for audio spatialization.
     */
    static monoStereoAndMultichannel: AVFoundation.AVAudioSpatializationFormats
}