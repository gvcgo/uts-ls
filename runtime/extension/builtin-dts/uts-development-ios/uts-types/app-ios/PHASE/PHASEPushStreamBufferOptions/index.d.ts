import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * Options that inform PHASE of an audio-stream buffer's playback priority.
 */
export class PHASEPushStreamBufferOptions{
    /**
     * Creates a push stream buffer option with the given raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Indicates a buffer processes after existing buffers in the queue.
     */
    static default: PHASE.PHASEPushStreamBufferOptions
    /**
     * Indicates a buffer restarts after it finishes processing.
     */
    static loops: PHASE.PHASEPushStreamBufferOptions
    /**
     * Indicates a buffer begins processing immediately.
     */
    static interrupts: PHASE.PHASEPushStreamBufferOptions
    /**
     * Indicates a buffer begins processing when an existing buffer loops.
     */
    static interruptsAtLoop: PHASE.PHASEPushStreamBufferOptions
}