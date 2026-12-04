import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNForwardLoss extends MetalPerformanceShaders.MPSCNNKernel{
    lossType: MetalPerformanceShaders.MPSCNNLossType
    reductionType: MetalPerformanceShaders.MPSCNNReductionType
    reduceAcrossBatch: Swift.Bool
    numberOfClasses: Swift.Int
    weight: Swift.Float
    labelSmoothing: Swift.Float
    epsilon: Swift.Float
    delta: Swift.Float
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
     * @paramLabel sourceImages
     * @paramLabel labels
     * @paramLabel weights
     * @paramLabel destinationStates
     * @paramLabel destinationImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], labels: MetalPerformanceShaders.MPSImage[], weights: MetalPerformanceShaders.MPSImage[], destinationStates: MetalPerformanceShaders.MPSState[], destinationImages: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel labels
     * @paramLabel weights
     * @paramLabel outStates
     * @paramLabel isTemporary
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], labels: MetalPerformanceShaders.MPSImage[], weights: MetalPerformanceShaders.MPSImage[], outStates: Swift.AutoreleasingUnsafeMutablePointer, isTemporary: Swift.Bool): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}