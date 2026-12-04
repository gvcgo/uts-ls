import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that implements a multistage distortion effect.
 */
export class AVAudioUnitDistortion extends AVFAudio.AVAudioUnitEffect{
    /**
     * Configures the audio distortion unit by loading a distortion preset.
     * @paramLabel _
     */
    loadFactoryPreset(param1: AVFAudio.AVAudioUnitDistortionPreset): void;
    /**
     * The gain that the audio unit applies to the signal before distortion, in decibels.
     */
    preGain: Swift.Float
    /**
     * The blend of the distorted and dry signals.
     */
    wetDryMix: Swift.Float
    /**
     * @paramLabel audioComponentDescription
     */
    constructor(audioComponentDescription: AudioToolbox.AudioComponentDescription);
    constructor();
}