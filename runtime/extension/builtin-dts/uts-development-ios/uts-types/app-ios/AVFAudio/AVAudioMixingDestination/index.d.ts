import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a connection to a mixer node from a node that conforms to the audio mixing protocol.
 */
export class AVAudioMixingDestination extends ObjectiveC.NSObject{
    /**
     * The underlying mixer connection point.
     */
    connectionPoint: AVFAudio.AVAudioConnectionPoint
}