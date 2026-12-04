import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A kernel that consumes two matrices and produces one matrix.
 */
export class MPSMatrixBinaryKernel extends MetalPerformanceShaders.MPSKernel{
    primarySourceMatrixOrigin: Metal.MTLOrigin
    secondarySourceMatrixOrigin: Metal.MTLOrigin
    resultMatrixOrigin: Metal.MTLOrigin
    batchStart: Swift.Int
    batchSize: Swift.Int
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    constructor();
}