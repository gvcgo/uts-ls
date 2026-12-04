import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A kernel that computes the YOLO loss and loss gradient between specified predictions and labels.
 */
export class MPSCNNYOLOLoss extends MetalPerformanceShaders.MPSCNNKernel{
    lossXY: MetalPerformanceShaders.MPSCNNLoss
    lossWH: MetalPerformanceShaders.MPSCNNLoss
    lossConfidence: MetalPerformanceShaders.MPSCNNLoss
    lossClasses: MetalPerformanceShaders.MPSCNNLoss
    scaleXY: Swift.Float
    scaleWH: Swift.Float
    scaleNoObject: Swift.Float
    scaleObject: Swift.Float
    scaleClass: Swift.Float
    minIOUForObjectPresence: Swift.Float
    maxIOUForObjectAbsence: Swift.Float
    reductionType: MetalPerformanceShaders.MPSCNNReductionType
    numberOfAnchorBoxes: Swift.Int
    anchorBoxes: Foundation.Data
    reduceAcrossBatch: Swift.Bool
    /**
     * @paramLabel device
     * @paramLabel lossDescriptor
     */
    constructor(device: Metal.MTLDevice, lossDescriptor: MetalPerformanceShaders.MPSCNNYOLOLossDescriptor);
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