import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * An object that connects to the system’s audio input.
 */
export class AVAudioInputNode extends AVFAudio.AVAudioIONode{
    /**
     * Supplies the data through the input node to the engine while operating in the manual rendering mode.
     * @paramLabel _
     * @paramLabel inputBlock
     */
    setManualRenderingInputPCMFormat(param1: AVFAudio.AVAudioFormat, inputBlock: (param0: (Swift.UInt32))=> Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>): Swift.Bool;
    /**
     * A Boolean that indicates whether the node is bypassing all processing of the voice processing unit.
     */
    isVoiceProcessingBypassed: Swift.Bool
    /**
     * A Boolean that indicates whether automatic gain control on the processed microphone or uplink signal is active.
     */
    isVoiceProcessingAGCEnabled: Swift.Bool
    /**
     * A Boolean that indicates whether the input of the voice processing unit is in a muted state.
     */
    isVoiceProcessingInputMuted: Swift.Bool
}