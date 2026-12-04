import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A structure that contains the number of destination, source, and broadcaset textures used by a custom kernel.
 */
export class MPSCustomKernelArgumentCount{
    constructor();
    /**
     * @paramLabel destinationTextureCount
     * @paramLabel sourceTextureCount
     * @paramLabel broadcastTextureCount
     */
    constructor(destinationTextureCount: Swift.UInt, sourceTextureCount: Swift.UInt, broadcastTextureCount: Swift.UInt);
}