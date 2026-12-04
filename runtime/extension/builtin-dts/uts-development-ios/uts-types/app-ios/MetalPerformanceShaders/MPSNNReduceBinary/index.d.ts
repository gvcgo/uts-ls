import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

/**
 * The base class for binary reduction filters.
 */
export class MPSNNReduceBinary extends MetalPerformanceShaders.MPSCNNBinaryKernel{
    primarySourceClipRect: Metal.MTLRegion
    secondarySourceClipRect: Metal.MTLRegion
    primaryOffset: MetalPerformanceShaders.MPSOffset
    secondaryOffset: MetalPerformanceShaders.MPSOffset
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