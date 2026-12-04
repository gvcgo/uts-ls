import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A gradient subtraction operator.
 */
export class MPSCNNSubtractGradient extends MetalPerformanceShaders.MPSCNNArithmeticGradient{
    /**
     * @paramLabel device
     * @paramLabel isSecondarySourceFilter
     */
    constructor(device: Metal.MTLDevice, isSecondarySourceFilter: Swift.Bool);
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