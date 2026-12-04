import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';
import * as PHASE from 'PHASE';

/**
 * A node that plays a sequence of audio buffers. 
 */
export class PHASEPushStreamNodeDefinition extends PHASE.PHASEGeneratorNodeDefinition{
    /**
     * Creates a named node definition for audio streams.
     * @paramLabel mixerDefinition
     * @paramLabel format
     * @paramLabel identifier
     */
    constructor(mixerDefinition: PHASE.PHASEMixerDefinition, format: AVFAudio.AVAudioFormat, identifier: Swift.String);
    /**
     * Creates a named node definition for audio streams.
     * @paramLabel mixerDefinition
     * @paramLabel format
     */
    constructor(mixerDefinition: PHASE.PHASEMixerDefinition, format: AVFAudio.AVAudioFormat);
    /**
     * The format of the audio stream data.
     */
    format: AVFAudio.AVAudioFormat
    /**
     * An option that resizes loudness of the audio stream for consistency.
     */
    normalize: Swift.Bool
}