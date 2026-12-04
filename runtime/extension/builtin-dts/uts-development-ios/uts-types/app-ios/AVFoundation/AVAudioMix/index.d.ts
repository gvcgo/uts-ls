import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that manages the input parameters for mixing audio tracks.
 */
export class AVAudioMix extends ObjectiveC.NSObject{
    /**
     * An array of input parameters for the mix.
     */
    inputParameters: AVFoundation.AVAudioMixInputParameters[]
    constructor();
}