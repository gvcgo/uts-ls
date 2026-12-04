import * as Swift from 'Swift';

/**
 * A protocol that defines stereo mixing properties a mixer uses.
 */
export interface AVAudioStereoMixing<AVAudioStereoMixing> extends NSObjectProtocol{
    /**
     * The bus’s stereo pan.
     */
    pan: Swift.Float
}