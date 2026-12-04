import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * An operation that manages the concurrent execution of one or more blocks.
 */
export class BlockOperation extends Foundation.Operation{
    /**
     * Creates and returns an 
 object and adds the specified block to it.
     * @paramLabel block
     */
    constructor(block: (param0: void)=> void);
    /**
     * Adds the specified block to the receiver’s list of blocks to perform.
     * @paramLabel _
     */
    addExecutionBlock(param1: (param0: void)=> void): void;
    /**
     * The blocks associated with the receiver.
     */
    executionBlocks: (param0: void)=> void[]
    /**
     * Creates and returns an 
 object and adds the specified block to it.
     */
    constructor();
}