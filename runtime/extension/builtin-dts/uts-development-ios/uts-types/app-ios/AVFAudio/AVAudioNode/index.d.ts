import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object you use for audio generation, processing, or an I/O block.
 */
export class AVAudioNode extends ObjectiveC.NSObject{
    /**
     * Clears a unit’s previous processing state.
     */
    reset(): void;
    /**
     * Gets the input format for the bus you specify.
     * @paramLabel forBus
     */
    inputFormat(forBus: Swift.Int): AVFAudio.AVAudioFormat;
    /**
     * Retrieves the output format for the bus you specify.
     * @paramLabel forBus
     */
    outputFormat(forBus: Swift.Int): AVFAudio.AVAudioFormat;
    /**
     * Retrieves the name of the output bus you specify.
     * @paramLabel forInputBus
     */
    name(forInputBus: Swift.Int): Swift.String;
    /**
     * Retrieves the name of the output bus you specify.
     * @paramLabel forOutputBus
     */
    name(forOutputBus: Swift.Int): Swift.String;
    /**
     * Installs an audio tap on a bus you specify to record, monitor, and observe the output of the node.
     * @paramLabel onBus
     * @paramLabel bufferSize
     * @paramLabel format
     * @paramLabel block
     */
    installTap(onBus: Swift.Int, bufferSize: Swift.UInt32, format: AVFAudio.AVAudioFormat, block: (param0: [AVFAudio.AVAudioPCMBuffer, AVFAudio.AVAudioTime])=> void): void;
    /**
     * Removes an audio tap on a bus you specify.
     * @paramLabel onBus
     */
    removeTap(onBus: Swift.Int): void;
    /**
     * The audio engine that manages the node, if any.
     */
    engine: AVFAudio.AVAudioEngine
    /**
     * The number of input busses for the node.
     */
    numberOfInputs: Swift.Int
    /**
     * The number of output busses for the node.
     */
    numberOfOutputs: Swift.Int
    /**
     * The most recent render time.
     */
    lastRenderTime: AVFAudio.AVAudioTime
    /**
     * An audio unit object that wraps or underlies the implementation’s audio unit.
     */
    auAudioUnit: AudioToolbox.AUAudioUnit
    /**
     * The processing latency of the node, in seconds.
     */
    latency: Swift.Double
    /**
     * The maximum render pipeline latency downstream of the node, in seconds.
     */
    outputPresentationLatency: Swift.Double
    constructor();
}