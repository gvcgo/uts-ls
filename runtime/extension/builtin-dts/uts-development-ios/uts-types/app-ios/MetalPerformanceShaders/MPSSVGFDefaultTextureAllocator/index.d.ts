import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

export class MPSSVGFDefaultTextureAllocator extends ObjectiveC.NSObject{
    device: Metal.MTLDevice
    allocatedTextureCount: Swift.Int
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel width
     * @paramLabel height
     */
    texture(_with: Metal.MTLPixelFormat, width: Swift.Int, height: Swift.Int): Metal.MTLTexture;
    /**
     * @paramLabel _
     */
    return(param1: Metal.MTLTexture): void;
    reset(): void;
    constructor();
}