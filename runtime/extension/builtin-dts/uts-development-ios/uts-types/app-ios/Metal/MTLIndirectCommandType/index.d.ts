import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The types of commands that you can encode into the indirect command buffer.
 */
export class MTLIndirectCommandType{
    /**
     * Initializes the set of command types from a raw integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A draw call command.
     */
    static draw: Metal.MTLIndirectCommandType
    /**
     * An indexed draw call command.
     */
    static drawIndexed: Metal.MTLIndirectCommandType
    /**
     * A draw call command for tessellated patches.
     */
    static drawPatches: Metal.MTLIndirectCommandType
    /**
     * An indexed draw call command for tessellated patches.
     */
    static drawIndexedPatches: Metal.MTLIndirectCommandType
    /**
     * A compute command using a grid aligned to threadgroup boundaries.
     */
    static concurrentDispatch: Metal.MTLIndirectCommandType
    /**
     * A compute command using an arbitrarily sized grid.
     */
    static concurrentDispatchThreads: Metal.MTLIndirectCommandType
}