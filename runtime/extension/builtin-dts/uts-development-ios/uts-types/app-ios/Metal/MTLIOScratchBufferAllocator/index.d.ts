import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A protocol your app implements to provide scratch memory to an input/output command queue.
 */
export interface MTLIOScratchBufferAllocator<MTLIOScratchBufferAllocator> extends NSObjectProtocol{
    /**
     * Creates a scratch memory buffer for an input/output command queue.
     * @paramLabel minimumSize
     */
    makeScratchBuffer<MTLIOScratchBufferAllocator>(minimumSize: Swift.Int): Metal.MTLIOScratchBuffer;
}