import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that encapsulates the parameters that the equalizer uses.
 */
export class AVAudioUnitEQFilterParameters extends ObjectiveC.NSObject{
    /**
     * The equalizer filter type.
     */
    filterType: AVFAudio.AVAudioUnitEQFilterType
    /**
     * The frequency of the equalizer filter, in hertz.
     */
    frequency: Swift.Float
    /**
     * The bandwidth of the equalizer filter, in octaves.
     */
    bandwidth: Swift.Float
    /**
     * The gain of the equalizer filter, in decibels.
     */
    gain: Swift.Float
    /**
     * The bypass state of the equalizer filter band.
     */
    bypass: Swift.Bool
}