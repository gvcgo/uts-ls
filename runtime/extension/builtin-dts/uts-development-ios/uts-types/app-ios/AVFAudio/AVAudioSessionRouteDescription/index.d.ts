import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that describes the input and output ports associated with a session’s audio route.
 */
export class AVAudioSessionRouteDescription extends ObjectiveC.NSObject{
    /**
     * An array of audio input port descriptions.
     */
    inputs: AVFAudio.AVAudioSessionPortDescription[]
    /**
     * An array of audio output port descriptions.
     */
    outputs: AVFAudio.AVAudioSessionPortDescription[]
    constructor();
}