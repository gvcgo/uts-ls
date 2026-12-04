import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

export class MPSNDArrayMatrixMultiplication extends MetalPerformanceShaders.MPSNDArrayMultiaryKernel{
    alpha: Swift.Double
    beta: Swift.Double
    /**
     * @paramLabel device
     * @paramLabel sourceCount
     */
    constructor(device: Metal.MTLDevice, sourceCount: Swift.Int);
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