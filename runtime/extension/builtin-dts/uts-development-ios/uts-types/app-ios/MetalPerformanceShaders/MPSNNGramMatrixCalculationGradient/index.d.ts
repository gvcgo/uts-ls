import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export class MPSNNGramMatrixCalculationGradient extends MetalPerformanceShaders.MPSCNNGradientKernel{
    alpha: Swift.Float
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel device
     * @paramLabel alpha
     */
    constructor(device: Metal.MTLDevice, alpha: Swift.Float);
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}