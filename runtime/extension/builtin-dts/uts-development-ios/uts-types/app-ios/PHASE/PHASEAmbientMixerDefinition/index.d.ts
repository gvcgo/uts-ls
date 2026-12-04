import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as simd from 'simd';
import * as AVFAudio from 'AVFAudio';
import * as PHASE from 'PHASE';

/**
 * An audio-layering object that outputs sound in a particular direction in 3D space.
 */
export class PHASEAmbientMixerDefinition extends PHASE.PHASEMixerDefinition{
    /**
     * Creates a named ambient mixer with the given channel layout and orientation.
     * @paramLabel channelLayout
     * @paramLabel orientation
     * @paramLabel identifier
     */
    constructor(channelLayout: AVFAudio.AVAudioChannelLayout, orientation: simd.simd_quatf, identifier: Swift.String);
    /**
     * Creates a named ambient mixer with the given channel layout and orientation.
     * @paramLabel channelLayout
     * @paramLabel orientation
     */
    constructor(channelLayout: AVFAudio.AVAudioChannelLayout, orientation: simd.simd_quatf);
    /**
     * A quaternion that describes the orientation of the speaker layout relative to the scene origin.
     */
    orientation: simd.simd_quatf
    /**
     * The channel layout of input audio.
     */
    inputChannelLayout: AVFAudio.AVAudioChannelLayout
}