import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Options for defining different kinds of error reporting.
 */
export class MTLCommandBufferErrorOption{
    /**
     * Initializes a set of error options from a raw integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A command buffer that encodes additional details about specific errors that occurred during command execution.
     */
    static encoderExecutionStatus: Metal.MTLCommandBufferErrorOption
}