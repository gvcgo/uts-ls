import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A region of an image.
 */
export class MPSRegion{
    constructor();
    /**
     * @paramLabel origin
     * @paramLabel size
     */
    constructor(origin: MetalPerformanceShaders.MPSOrigin, size: MetalPerformanceShaders.MPSSize);
}