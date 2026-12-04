import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An encapsulation of a texture's dimensions, format, type, and usage. 
 */
export class MPSStateTextureInfo{
    constructor();
    /**
     * @paramLabel width
     * @paramLabel height
     * @paramLabel depth
     * @paramLabel arrayLength
     * @paramLabel pixelFormat
     * @paramLabel textureType
     * @paramLabel usage
     * @paramLabel _reserved
     */
    constructor(width: Swift.Int, height: Swift.Int, depth: Swift.Int, arrayLength: Swift.Int, pixelFormat: Metal.MTLPixelFormat, textureType: Metal.MTLTextureType, usage: Metal.MTLTextureUsage, _reserved: [Swift.Int, Swift.Int, Swift.Int, Swift.Int]);
}