import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * An object that performs audio input or output in the engine.
 */
export class AVAudioIONode extends AVFAudio.AVAudioNode{
    /**
     * The presentation or hardware latency, applicable when rendering to or from an audio device.
     */
    presentationLatency: Swift.Double
    /**
     * The node’s underlying audio unit, if any.
     */
    audioUnit: Swift.OpaquePointer
    /**
     * A Boolean value that indicates whether voice processing is in an enabled state.
     */
    isVoiceProcessingEnabled: Swift.Bool
    /**
     * Enables or disables voice processing on the I/O node.
     * @paramLabel _
     */
    setVoiceProcessingEnabled(param1: Swift.Bool): void;
    constructor();
}