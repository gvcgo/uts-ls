import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

/**
 * The base class for unary reduction filters.
 */
export class MPSNNReduceUnary extends MetalPerformanceShaders.MPSCNNKernel{
    clipRectSource: Metal.MTLRegion
    offset: MetalPerformanceShaders.MPSOffset
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}