import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A gradient fully connected convolution layer.
 */
export class MPSCNNFullyConnectedGradient extends MetalPerformanceShaders.MPSCNNConvolutionGradient{
    /**
     * @paramLabel device
     * @paramLabel weights
     */
    constructor(device: Metal.MTLDevice, weights: MetalPerformanceShaders.MPSCNNConvolutionDataSource);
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