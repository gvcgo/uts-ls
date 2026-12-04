import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that implements a reverb effect.
 */
export class AVAudioUnitReverb extends AVFAudio.AVAudioUnitEffect{
    /**
     * Configures the audio unit as a reverb preset.
     * @paramLabel _
     */
    loadFactoryPreset(param1: AVFAudio.AVAudioUnitReverbPreset): void;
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