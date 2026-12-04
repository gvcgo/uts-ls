import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * The buffer options that control the playback scheduling.
 */
export class AVAudioPlayerNodeBufferOptions{
    /**
     * Creates a new instance with the raw value you specify.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option that indicates the buffer loops indefinitely.
     */
    static loops: AVFAudio.AVAudioPlayerNodeBufferOptions
    /**
     * An option that indicates the buffer interrupts any buffer in a playing state.
     */
    static interrupts: AVFAudio.AVAudioPlayerNodeBufferOptions
    /**
     * An option that indicates the buffer interrupts any buffer in a playing state at its loop point.
     */
    static interruptsAtLoop: AVFAudio.AVAudioPlayerNodeBufferOptions
}