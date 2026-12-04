import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNPad extends MetalPerformanceShaders.MPSCNNKernel{
    paddingSizeBefore: MetalPerformanceShaders.MPSImageCoordinate
    paddingSizeAfter: MetalPerformanceShaders.MPSImageCoordinate
    fillValue: Swift.Float
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel device
     * @paramLabel paddingSizeBefore
     * @paramLabel paddingSizeAfter
     */
    constructor(device: Metal.MTLDevice, paddingSizeBefore: MetalPerformanceShaders.MPSImageCoordinate, paddingSizeAfter: MetalPerformanceShaders.MPSImageCoordinate);
    /**
     * @paramLabel device
     * @paramLabel paddingSizeBefore
     * @paramLabel paddingSizeAfter
     * @paramLabel fillValueArray
     */
    constructor(device: Metal.MTLDevice, paddingSizeBefore: MetalPerformanceShaders.MPSImageCoordinate, paddingSizeAfter: MetalPerformanceShaders.MPSImageCoordinate, fillValueArray: Foundation.Data);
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