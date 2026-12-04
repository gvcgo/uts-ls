import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * A representation of either a source or destination connection point in the audio engine.
 */
export class AVAudioConnectionPoint extends ObjectiveC.NSObject{
    /**
     * Creates a connection point object.
     * @paramLabel node
     * @paramLabel bus
     */
    constructor(node: AVFAudio.AVAudioNode, bus: Swift.Int);
    /**
     * The node in the connection point.
     */
    node: AVFAudio.AVAudioNode
    /**
     * The bus on the node in the connection point.
     */
    bus: Swift.Int
}