import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A range of commands in an indirect command buffer.
 */
export class MTLIndirectCommandBufferExecutionRange{
    /**
     * Initializes an command execution range.
     */
    constructor();
    /**
     * Initializes an command execution range.
     * @paramLabel location
     * @paramLabel length
     */
    constructor(location: Swift.UInt32, length: Swift.UInt32);
}