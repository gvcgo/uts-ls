import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export class MPSNNLocalCorrelation extends MetalPerformanceShaders.MPSNNReduceBinary{
    windowInX: Swift.Int
    windowInY: Swift.Int
    strideInX: Swift.Int
    strideInY: Swift.Int
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel device
     * @paramLabel windowInX
     * @paramLabel windowInY
     * @paramLabel strideInX
     * @paramLabel strideInY
     */
    constructor(device: Metal.MTLDevice, windowInX: Swift.Int, windowInY: Swift.Int, strideInX: Swift.Int, strideInY: Swift.Int);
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