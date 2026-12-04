import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

export interface MPSSVGFTextureAllocator<MPSSVGFTextureAllocator> extends NSObjectProtocol{
    /**
     * @paramLabel with
     * @paramLabel width
     * @paramLabel height
     */
    texture<MPSSVGFTextureAllocator>(_with: Metal.MTLPixelFormat, width: Swift.Int, height: Swift.Int): Metal.MTLTexture;
    /**
     * @paramLabel _
     */
    return<MPSSVGFTextureAllocator>(param1: Metal.MTLTexture): void;
}