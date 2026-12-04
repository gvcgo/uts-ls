import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * An object that implements a delay effect.
 */
export class AVAudioUnitDelay extends AVFAudio.AVAudioUnitEffect{
    /**
     * The time for the input signal to reach the output.
     */
    delayTime: Swift.Double
    /**
     * The amount of the output signal that feeds back into the delay line.
     */
    feedback: Swift.Float
    /**
     * The cutoff frequency above which high frequency content rolls off, in hertz.
     */
    lowPassCutoff: Swift.Float
    /**
     * The blend of the wet and dry signals.
     */
    wetDryMix: Swift.Float
    /**
     * @paramLabel audioComponentDescription
     */
    constructor(audioComponentDescription: AudioToolbox.AudioComponentDescription);
    constructor();
}