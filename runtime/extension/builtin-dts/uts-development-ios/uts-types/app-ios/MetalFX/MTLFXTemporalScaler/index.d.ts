import * as MetalFX from 'MetalFX';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

export interface MTLFXTemporalScaler<MTLFXTemporalScaler> extends NSObjectProtocol{
    colorTextureUsage: Metal.MTLTextureUsage
    depthTextureUsage: Metal.MTLTextureUsage
    motionTextureUsage: Metal.MTLTextureUsage
    outputTextureUsage: Metal.MTLTextureUsage
    inputContentWidth: Swift.Int
    inputContentHeight: Swift.Int
    colorTexture: Metal.MTLTexture
    depthTexture: Metal.MTLTexture
    motionTexture: Metal.MTLTexture
    outputTexture: Metal.MTLTexture
    exposureTexture: Metal.MTLTexture
    preExposure: Swift.Float
    jitterOffsetX: Swift.Float
    jitterOffsetY: Swift.Float
    motionVectorScaleX: Swift.Float
    motionVectorScaleY: Swift.Float
    reset: Swift.Bool
    isDepthReversed: Swift.Bool
    colorTextureFormat: Metal.MTLPixelFormat
    depthTextureFormat: Metal.MTLPixelFormat
    motionTextureFormat: Metal.MTLPixelFormat
    outputTextureFormat: Metal.MTLPixelFormat
    inputWidth: Swift.Int
    inputHeight: Swift.Int
    outputWidth: Swift.Int
    outputHeight: Swift.Int
    inputContentMinScale: Swift.Float
    inputContentMaxScale: Swift.Float
    fence: Metal.MTLFence
    /**
     * @paramLabel commandBuffer
     */
    encode<MTLFXTemporalScaler>(commandBuffer: Metal.MTLCommandBuffer): void;
}