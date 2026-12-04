import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A filter that performs edge-aware filtering on an image.
 */
export class MPSImageGuidedFilter extends MetalPerformanceShaders.MPSKernel{
    kernelDiameter: Swift.Int
    epsilon: Swift.Float
    reconstructScale: Swift.Float
    reconstructOffset: Swift.Float
    /**
     * @paramLabel device
     * @paramLabel kernelDiameter
     */
    constructor(device: Metal.MTLDevice, kernelDiameter: Swift.Int);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel sourceTexture
     * @paramLabel guidanceTexture
     * @paramLabel weightsTexture
     * @paramLabel destinationCoefficientsTexture
     */
    encodeRegression(to: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, guidanceTexture: Metal.MTLTexture, weightsTexture: Metal.MTLTexture, destinationCoefficientsTexture: Metal.MTLTexture): void;
    /**
     * @paramLabel to
     * @paramLabel guidanceTexture
     * @paramLabel coefficientsTexture
     * @paramLabel destinationTexture
     */
    encodeReconstruction(to: Metal.MTLCommandBuffer, guidanceTexture: Metal.MTLTexture, coefficientsTexture: Metal.MTLTexture, destinationTexture: Metal.MTLTexture): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel source
     * @paramLabel guidance
     * @paramLabel weights
     * @paramLabel destinationCoefficientsA
     * @paramLabel destinationCoefficientsB
     */
    encodeRegression(commandBuffer: Metal.MTLCommandBuffer, source: Metal.MTLTexture, guidance: Metal.MTLTexture, weights: Metal.MTLTexture, destinationCoefficientsA: Metal.MTLTexture, destinationCoefficientsB: Metal.MTLTexture): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel guidance
     * @paramLabel coefficientsA
     * @paramLabel coefficientsB
     * @paramLabel destination
     */
    encodeReconstruction(commandBuffer: Metal.MTLCommandBuffer, guidance: Metal.MTLTexture, coefficientsA: Metal.MTLTexture, coefficientsB: Metal.MTLTexture, destination: Metal.MTLTexture): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}