import * as Metal from 'Metal';

/**
 * A protocol your app implements that wraps a Metal buffer instance to serve as scratch memory for an input/output command queue.
 */
export interface MTLIOScratchBuffer<MTLIOScratchBuffer> extends NSObjectProtocol{
    /**
     * A Metal buffer that serves as scratch memory for an input/output command queue.
     */
    buffer: Metal.MTLBuffer
}