import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that implements a multiband equalizer.
 */
export class AVAudioUnitEQ extends AVFAudio.AVAudioUnitEffect{
    /**
     * Creates an audio unit equalizer object with the specified number of bands.
     * @paramLabel numberOfBands
     */
    constructor(numberOfBands: Swift.Int);
    /**
     * An array of equalizer filter parameters.
     */
    bands: AVFAudio.AVAudioUnitEQFilterParameters[]
    /**
     * The overall gain adjustment that the audio unit applies to the signal, in decibels.
     */
    globalGain: Swift.Float
    /**
     * Creates an audio unit equalizer object with the specified number of bands.
     * @paramLabel audioComponentDescription
     */
    constructor(audioComponentDescription: AudioToolbox.AudioComponentDescription);
    /**
     * Creates an audio unit equalizer object with the specified number of bands.
     */
    constructor();
}