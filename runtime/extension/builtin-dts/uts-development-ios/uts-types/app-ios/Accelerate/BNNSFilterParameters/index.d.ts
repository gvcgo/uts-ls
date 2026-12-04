import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains common filter parameters.
 */
export class BNNSFilterParameters{
    /**
     * Returns a new common filter parameters structure.
     */
    constructor();
    /**
     * Returns a new common filter parameters structure.
     * @paramLabel flags
     * @paramLabel n_threads
     * @paramLabel alloc_memory
     * @paramLabel free_memory
     */
    constructor(flags: Swift.UInt32, n_threads: Swift.Int, alloc_memory: (param0: [Swift.UnsafeMutablePointer, Swift.Int, Swift.Int])=> Swift.Int32, free_memory: (param0: (Swift.UnsafeMutableRawPointer))=> void);
    /**
     * Returns a new common filter parameters structure.
     * @paramLabel options
     * @paramLabel threadCount
     * @paramLabel allocator
     * @paramLabel deallocator
     */
    constructor(options: Accelerate.BNNSFlags, threadCount: Swift.Int, allocator: (param0: [Swift.UnsafeMutablePointer, Swift.Int, Swift.Int])=> Swift.Int32, deallocator: (param0: (Swift.UnsafeMutableRawPointer))=> void);
    options: Accelerate.BNNSFlags
    threadCount: Swift.Int
    allocator: (param0: [Swift.UnsafeMutablePointer, Swift.Int, Swift.Int])=> Swift.Int32
    deallocator: (param0: (Swift.UnsafeMutableRawPointer))=> void
}