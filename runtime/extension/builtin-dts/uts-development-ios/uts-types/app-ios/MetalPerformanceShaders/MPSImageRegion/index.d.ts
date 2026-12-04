import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSImageRegion{
    constructor();
    /**
     * @paramLabel offset
     * @paramLabel size
     */
    constructor(offset: MetalPerformanceShaders.MPSImageCoordinate, size: MetalPerformanceShaders.MPSImageCoordinate);
}