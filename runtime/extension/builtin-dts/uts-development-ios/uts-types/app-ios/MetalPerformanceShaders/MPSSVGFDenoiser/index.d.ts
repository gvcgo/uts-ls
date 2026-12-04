import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSSVGFDenoiser extends ObjectiveC.NSObject{
    svgf: MetalPerformanceShaders.MPSSVGF
    textureAllocator: MetalPerformanceShaders.MPSSVGFTextureAllocator
    bilateralFilterIterations: Swift.Int
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel SVGF
     * @paramLabel textureAllocator
     */
    constructor(SVGF: MetalPerformanceShaders.MPSSVGF, textureAllocator: MetalPerformanceShaders.MPSSVGFTextureAllocator);
    clearTemporalHistory(): void;
    releaseTemporaryTextures(): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceTexture
     * @paramLabel motionVectorTexture
     * @paramLabel depthNormalTexture
     * @paramLabel previousDepthNormalTexture
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, motionVectorTexture: Metal.MTLTexture, depthNormalTexture: Metal.MTLTexture, previousDepthNormalTexture: Metal.MTLTexture): Metal.MTLTexture;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceTexture
     * @paramLabel destinationTexture
     * @paramLabel sourceTexture2
     * @paramLabel destinationTexture2
     * @paramLabel motionVectorTexture
     * @paramLabel depthNormalTexture
     * @paramLabel previousDepthNormalTexture
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceTexture: Metal.MTLTexture, destinationTexture: Swift.AutoreleasingUnsafeMutablePointer<Metal.MTLTexture>, sourceTexture2: Metal.MTLTexture, destinationTexture2: Swift.AutoreleasingUnsafeMutablePointer<Metal.MTLTexture>, motionVectorTexture: Metal.MTLTexture, depthNormalTexture: Metal.MTLTexture, previousDepthNormalTexture: Metal.MTLTexture): void;
    constructor();
}