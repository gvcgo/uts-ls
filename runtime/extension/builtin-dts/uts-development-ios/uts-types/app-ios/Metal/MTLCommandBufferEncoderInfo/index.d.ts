import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object describing the execution of commands from a specific command encoder.
 */
export interface MTLCommandBufferEncoderInfo<MTLCommandBufferEncoderInfo> extends NSObjectProtocol{
    /**
     * The label string of the encoder.
     */
    label: Swift.String
    /**
     * An array of debug signposts that Metal recorded during execution of commands in the command encoder.
     */
    debugSignposts: Swift.String[]
    /**
     * The execution status of the command encoder.
     */
    errorState: Metal.MTLCommandEncoderErrorState
}