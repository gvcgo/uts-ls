import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that takes any number of inputs and converts them into a single output.
 */
export class AVAudioMixerNode extends AVFAudio.AVAudioNode{
    /**
     * Creates an audio mixer node.
     */
    constructor();
    /**
     * The mixer’s output volume.
     */
    outputVolume: Swift.Float
    /**
     * An audio bus that isn’t in a connected state.
     */
    nextAvailableInputBus: Swift.Int
}