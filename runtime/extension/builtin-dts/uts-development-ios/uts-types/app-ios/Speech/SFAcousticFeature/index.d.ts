import * as ObjectiveC from 'ObjectiveC';
import * as Speech from 'Speech';
import * as Swift from 'Swift';

/**
 * The value of a voice analysis metric.
 */
export class SFAcousticFeature extends ObjectiveC.NSObject{
    /**
     * The duration of the audio frame.
     */
    frameDuration: Swift.Double
    constructor();
    /**
     * An array of feature values, one value per audio frame, corresponding to a transcript segment of recorded audio.
     */
    acousticFeatureValuePerFrame: Swift.Double[]
}