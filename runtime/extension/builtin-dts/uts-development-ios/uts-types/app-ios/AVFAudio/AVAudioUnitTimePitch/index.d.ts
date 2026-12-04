import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * An object that provides a good-quality playback rate and pitch shifting independently of each other.
 */
export class AVAudioUnitTimePitch extends AVFAudio.AVAudioUnitTimeEffect{
    /**
     * The playback rate of the input signal.
     */
    rate: Swift.Float
    /**
     * The amount to use to pitch shift the input signal.
     */
    pitch: Swift.Float
    /**
     * The amount of overlap between segments of the input audio signal.
     */
    overlap: Swift.Float
    /**
     * @paramLabel audioComponentDescription
     */
    constructor(audioComponentDescription: AudioToolbox.AudioComponentDescription);
    constructor();
}