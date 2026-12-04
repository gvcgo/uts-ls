import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A kernel that computes the loss and loss gradient between specified predictions and labels.
 */
export class MPSCNNLoss extends MetalPerformanceShaders.MPSCNNKernel{
    lossType: MetalPerformanceShaders.MPSCNNLossType
    reductionType: MetalPerformanceShaders.MPSCNNReductionType
    weight: Swift.Float
    labelSmoothing: Swift.Float
    numberOfClasses: Swift.Int
    epsilon: Swift.Float
    delta: Swift.Float
    reduceAcrossBatch: Swift.Bool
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
     * @paramLabel sourceImage
     * @paramLabel labels
     * @paramLabel destinationImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, labels: MetalPerformanceShaders.MPSCNNLossLabels, destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel labels
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, labels: MetalPerformanceShaders.MPSCNNLossLabels): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel labels
     * @paramLabel destinationImages
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], labels: MetalPerformanceShaders.MPSCNNLossLabels[], destinationImages: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel labels
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], labels: MetalPerformanceShaders.MPSCNNLossLabels[]): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}