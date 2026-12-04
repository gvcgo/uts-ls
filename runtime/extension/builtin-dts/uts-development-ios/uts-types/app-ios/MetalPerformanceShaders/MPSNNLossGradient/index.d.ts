import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNLossGradient extends MetalPerformanceShaders.MPSCNNBinaryKernel{
    lossType: MetalPerformanceShaders.MPSCNNLossType
    reductionType: MetalPerformanceShaders.MPSCNNReductionType
    reduceAcrossBatch: Swift.Bool
    numberOfClasses: Swift.Int
    weight: Swift.Float
    labelSmoothing: Swift.Float
    epsilon: Swift.Float
    delta: Swift.Float
    computeLabelGradients: Swift.Bool
    /**
     * @paramLabel device
     * @paramLabel lossDescriptor
     */
    constructor(device: Metal.MTLDevice, lossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceGradients
     * @paramLabel sourceImages
     * @paramLabel labels
     * @paramLabel weights
     * @paramLabel sourceStates
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceGradients: MetalPerformanceShaders.MPSImage[], sourceImages: MetalPerformanceShaders.MPSImage[], labels: MetalPerformanceShaders.MPSImage[], weights: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[]): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceGradients
     * @paramLabel sourceImages
     * @paramLabel labels
     * @paramLabel weights
     * @paramLabel sourceStates
     * @paramLabel destinationGradients
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceGradients: MetalPerformanceShaders.MPSImage[], sourceImages: MetalPerformanceShaders.MPSImage[], labels: MetalPerformanceShaders.MPSImage[], weights: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[], destinationGradients: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}