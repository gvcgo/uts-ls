import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * Base class for basic arithmetic nodes
 */
export class MPSImageArithmetic extends MetalPerformanceShaders.MPSBinaryImageKernel{
    primaryScale: Swift.Float
    secondaryScale: Swift.Float
    bias: Swift.Float
    primaryStrideInPixels: Metal.MTLSize
    secondaryStrideInPixels: Metal.MTLSize
    minimumValue: Swift.Float
    maximumValue: Swift.Float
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