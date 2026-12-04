import * as MetalFX from 'MetalFX';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

export interface MTLFXSpatialScaler<MTLFXSpatialScaler> extends NSObjectProtocol{
    colorTextureUsage: Metal.MTLTextureUsage
    outputTextureUsage: Metal.MTLTextureUsage
    inputContentWidth: Swift.Int
    inputContentHeight: Swift.Int
    colorTexture: Metal.MTLTexture
    outputTexture: Metal.MTLTexture
    colorTextureFormat: Metal.MTLPixelFormat
    outputTextureFormat: Metal.MTLPixelFormat
    inputWidth: Swift.Int
    inputHeight: Swift.Int
    outputWidth: Swift.Int
    outputHeight: Swift.Int
    colorProcessingMode: MetalFX.MTLFXSpatialScalerColorProcessingMode
    fence: Metal.MTLFence
    /**
     * @paramLabel commandBuffer
     */
    encode<MTLFXSpatialScaler>(commandBuffer: Metal.MTLCommandBuffer): void;
}