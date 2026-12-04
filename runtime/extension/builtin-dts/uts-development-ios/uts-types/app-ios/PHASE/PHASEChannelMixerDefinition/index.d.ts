import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';
import * as PHASE from 'PHASE';

/**
 * An audio-layering object that routes sound directly to the device's output.
 */
export class PHASEChannelMixerDefinition extends PHASE.PHASEMixerDefinition{
    /**
     * Creates a named channel mixer with the given channel layout.
     * @paramLabel channelLayout
     * @paramLabel identifier
     */
    constructor(channelLayout: AVFAudio.AVAudioChannelLayout, identifier: Swift.String);
    /**
     * Creates a named channel mixer with the given channel layout.
     * @paramLabel channelLayout
     */
    constructor(channelLayout: AVFAudio.AVAudioChannelLayout);
    /**
     * The channel layout of the mixer's input audio.
     */
    inputChannelLayout: AVFAudio.AVAudioChannelLayout
}