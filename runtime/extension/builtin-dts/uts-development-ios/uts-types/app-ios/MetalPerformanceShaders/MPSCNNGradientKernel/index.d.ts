import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * The base class for gradient layers.
 */
export class MPSCNNGradientKernel extends MetalPerformanceShaders.MPSCNNBinaryKernel{
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    kernelOffsetX: Swift.Int
    kernelOffsetY: Swift.Int
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel gradientState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceGradient: MetalPerformanceShaders.MPSImage, sourceImage: MetalPerformanceShaders.MPSImage, gradientState: MetalPerformanceShaders.MPSState): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel gradientState
     * @paramLabel destinationGradient
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceGradient: MetalPerformanceShaders.MPSImage, sourceImage: MetalPerformanceShaders.MPSImage, gradientState: MetalPerformanceShaders.MPSState, destinationGradient: MetalPerformanceShaders.MPSImage): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceGradients
     * @paramLabel sourceImages
     * @paramLabel gradientStates
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceGradients: MetalPerformanceShaders.MPSImage[], sourceImages: MetalPerformanceShaders.MPSImage[], gradientStates: MetalPerformanceShaders.MPSState[]): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceGradients
     * @paramLabel sourceImages
     * @paramLabel gradientStates
     * @paramLabel destinationGradients
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceGradients: MetalPerformanceShaders.MPSImage[], sourceImages: MetalPerformanceShaders.MPSImage[], gradientStates: MetalPerformanceShaders.MPSState[], destinationGradients: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}