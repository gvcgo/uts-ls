import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that manages a graph of audio nodes, controls playback, and configures real-time rendering constraints.
 */
export class AVAudioEngine extends ObjectiveC.NSObject{
    /**
     * Creates an audio engine instance for rendering in real time.
     */
    constructor();
    /**
     * Attaches an audio node to the audio engine.
     * @paramLabel _
     */
    attach(param1: AVFAudio.AVAudioNode): void;
    /**
     * Detaches an audio node from the audio engine.
     * @paramLabel _
     */
    detach(param1: AVFAudio.AVAudioNode): void;
    /**
     * Establishes a connection between a source node and multiple destination nodes.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel fromBus
     * @paramLabel toBus
     * @paramLabel format
     */
    connect(param1: AVFAudio.AVAudioNode, to: AVFAudio.AVAudioNode, fromBus: Swift.Int, toBus: Swift.Int, format: AVFAudio.AVAudioFormat): void;
    /**
     * Establishes a connection between a source node and multiple destination nodes.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel format
     */
    connect(param1: AVFAudio.AVAudioNode, to: AVFAudio.AVAudioNode, format: AVFAudio.AVAudioFormat): void;
    /**
     * Establishes a connection between a source node and multiple destination nodes.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel fromBus
     * @paramLabel format
     */
    connect(param1: AVFAudio.AVAudioNode, to: AVFAudio.AVAudioConnectionPoint[], fromBus: Swift.Int, format: AVFAudio.AVAudioFormat): void;
    /**
     * Removes the input connection of a node on the specified bus.
     * @paramLabel _
     * @paramLabel bus
     */
    disconnectNodeInput(param1: AVFAudio.AVAudioNode, bus: Swift.Int): void;
    /**
     * Removes the input connection of a node on the specified bus.
     * @paramLabel _
     */
    disconnectNodeInput(param1: AVFAudio.AVAudioNode): void;
    /**
     * Removes the output connection of a node on the specified bus.
     * @paramLabel _
     * @paramLabel bus
     */
    disconnectNodeOutput(param1: AVFAudio.AVAudioNode, bus: Swift.Int): void;
    /**
     * Removes the output connection of a node on the specified bus.
     * @paramLabel _
     */
    disconnectNodeOutput(param1: AVFAudio.AVAudioNode): void;
    /**
     * Prepares the audio engine for starting.
     */
    prepare(): void;
    /**
     * Starts the audio engine.
     */
    start(): void;
    /**
     * Pauses the audio engine.
     */
    pause(): void;
    /**
     * Resets all audio nodes in the audio engine.
     */
    reset(): void;
    /**
     * Stops the audio engine and releases any previously prepared resources.
     */
    stop(): void;
    /**
     * Returns connection information about a node’s input bus.
     * @paramLabel for
     * @paramLabel inputBus
     */
    inputConnectionPoint(_for: AVFAudio.AVAudioNode, inputBus: Swift.Int): AVFAudio.AVAudioConnectionPoint;
    /**
     * Returns connection information about a node’s output bus.
     * @paramLabel for
     * @paramLabel outputBus
     */
    outputConnectionPoints(_for: AVFAudio.AVAudioNode, outputBus: Swift.Int): AVFAudio.AVAudioConnectionPoint[];
    /**
     * The music sequence instance that you attach to the audio engine, if any.
     */
    musicSequence: Swift.OpaquePointer
    /**
     * The audio engine’s singleton output audio node.
     */
    outputNode: AVFAudio.AVAudioOutputNode
    /**
     * The audio engine’s singleton input audio node.
     */
    inputNode: AVFAudio.AVAudioInputNode
    /**
     * The audio engine’s optional singleton main mixer node.
     */
    mainMixerNode: AVFAudio.AVAudioMixerNode
    /**
     * A Boolean value that indicates whether the audio engine is running.
     */
    isRunning: Swift.Bool
    /**
     * A Boolean value that indicates whether autoshutdown is in an enabled state.
     */
    isAutoShutdownEnabled: Swift.Bool
    /**
     * A read-only set that contains the nodes you attach to the audio engine.
     */
    attachedNodes: Swift.Set<AVFAudio.AVAudioNode>
    /**
     * Sets the engine to operate in manual rendering mode with the render format and maximum frame count you specify.
     * @paramLabel _
     * @paramLabel format
     * @paramLabel maximumFrameCount
     */
    enableManualRenderingMode(param1: AVFAudio.AVAudioEngineManualRenderingMode, format: AVFAudio.AVAudioFormat, maximumFrameCount: Swift.UInt32): void;
    /**
     * Sets the engine to render to or from an audio device.
     */
    disableManualRenderingMode(): void;
    /**
     * Makes a render call to the engine operating in the offline manual rendering mode.
     * @paramLabel _
     * @paramLabel to
     */
    renderOffline(param1: Swift.UInt32, to: AVFAudio.AVAudioPCMBuffer): AVFAudio.AVAudioEngineManualRenderingStatus;
    /**
     * The block that renders the engine when operating in manual rendering mode.
     */
    manualRenderingBlock: (param0: [Swift.UInt32, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>, Swift.UnsafeMutablePointer<Swift.Int32>])=> AVFAudio.AVAudioEngineManualRenderingStatus
    /**
     * A Boolean value that indicates whether the engine is operating in manual rendering mode.
     */
    isInManualRenderingMode: Swift.Bool
    /**
     * The manual rendering mode configured on the engine.
     */
    manualRenderingMode: AVFAudio.AVAudioEngineManualRenderingMode
    /**
     * The render format of the engine in manual rendering mode.
     */
    manualRenderingFormat: AVFAudio.AVAudioFormat
    /**
     * The maximum number of PCM sample frames the engine produces in any single render call in manual rendering mode.
     */
    manualRenderingMaximumFrameCount: Swift.UInt32
    /**
     * An indication of where the engine is on its render timeline in manual rendering mode.
     */
    manualRenderingSampleTime: Swift.Int64
    /**
     * Establishes a MIDI-only connection between a source node and multiple destination nodes.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel format
     * @paramLabel block
     */
    connectMIDI(param1: AVFAudio.AVAudioNode, to: AVFAudio.AVAudioNode, format: AVFAudio.AVAudioFormat, block: (param0: [Swift.Int64, Swift.UInt8, Swift.Int, Swift.UnsafePointer<Swift.UInt8>])=> Swift.Int32): void;
    /**
     * Establishes a MIDI-only connection between a source node and multiple destination nodes.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel format
     * @paramLabel eventListBlock
     */
    connectMIDI(param1: AVFAudio.AVAudioNode, to: AVFAudio.AVAudioNode, format: AVFAudio.AVAudioFormat, eventListBlock: (param0: [Swift.Int64, Swift.UInt8, Swift.UnsafePointer<CoreMIDI.MIDIEventList>])=> Swift.Int32): void;
    /**
     * Establishes a MIDI-only connection between a source node and multiple destination nodes.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel format
     * @paramLabel block
     */
    connectMIDI(param1: AVFAudio.AVAudioNode, to: AVFAudio.AVAudioNode[], format: AVFAudio.AVAudioFormat, block: (param0: [Swift.Int64, Swift.UInt8, Swift.Int, Swift.UnsafePointer<Swift.UInt8>])=> Swift.Int32): void;
    /**
     * Establishes a MIDI-only connection between a source node and multiple destination nodes.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel format
     * @paramLabel eventListBlock
     */
    connectMIDI(param1: AVFAudio.AVAudioNode, to: AVFAudio.AVAudioNode[], format: AVFAudio.AVAudioFormat, eventListBlock: (param0: [Swift.Int64, Swift.UInt8, Swift.UnsafePointer<CoreMIDI.MIDIEventList>])=> Swift.Int32): void;
    /**
     * Removes a MIDI connection between one source node and multiple destination nodes.
     * @paramLabel _
     * @paramLabel from
     */
    disconnectMIDI(param1: AVFAudio.AVAudioNode, from: AVFAudio.AVAudioNode): void;
    /**
     * Removes a MIDI connection between one source node and multiple destination nodes.
     * @paramLabel _
     * @paramLabel from
     */
    disconnectMIDI(param1: AVFAudio.AVAudioNode, from: AVFAudio.AVAudioNode[]): void;
    /**
     * Disconnects all input MIDI connections from a node.
     * @paramLabel _
     */
    disconnectMIDIInput(param1: AVFAudio.AVAudioNode): void;
    /**
     * Disconnects all output MIDI connections from a node.
     * @paramLabel _
     */
    disconnectMIDIOutput(param1: AVFAudio.AVAudioNode): void;
}