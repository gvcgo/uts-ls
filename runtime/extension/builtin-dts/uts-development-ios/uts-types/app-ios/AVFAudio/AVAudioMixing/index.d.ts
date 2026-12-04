import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * A collection of properties that are applicable to the input bus of a mixer node.
 */
export interface AVAudioMixing<AVAudioMixing> extends AVAudio3DMixing, NSObjectProtocol, AVAudioStereoMixing{
    /**
     * Gets the audio mixing destination object that corresponds to the specified mixer node and input bus.
     * @paramLabel forMixer
     * @paramLabel bus
     */
    destination<AVAudioMixing>(forMixer: AVFAudio.AVAudioNode, bus: Swift.Int): AVFAudio.AVAudioMixingDestination;
    /**
     * The bus’s input volume.
     */
    volume: Swift.Float
}