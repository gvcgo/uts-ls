import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * An image, decoded on the GPU, that can be used to render various SpriteKit objects.
 */
export class SKTexture extends ObjectiveC.NSObject{
    /**
     * Creates a texture from the specified noise map.
     * @paramLabel imageNamed
     */
    constructor(imageNamed: Swift.String);
    /**
     * Creates a texture from the specified noise map.
     * @paramLabel rect
     * @paramLabel in
     */
    constructor(rect: CoreFoundation.CGRect, _in: SpriteKit.SKTexture);
    /**
     * Creates a texture from the specified noise map.
     * @paramLabel vectorNoiseWithSmoothness
     * @paramLabel size
     */
    constructor(vectorNoiseWithSmoothness: CoreGraphics.CGFloat, size: CoreFoundation.CGSize);
    /**
     * Creates a texture from the specified noise map.
     * @paramLabel noiseWithSmoothness
     * @paramLabel size
     * @paramLabel grayscale
     */
    constructor(noiseWithSmoothness: CoreGraphics.CGFloat, size: CoreFoundation.CGSize, grayscale: Swift.Bool);
    /**
     * Creates a texture from the specified noise map.
     * @paramLabel cgImage
     */
    constructor(cgImage: CoreGraphics.CGImage);
    /**
     * Creates a texture from the specified noise map.
     * @paramLabel image
     */
    constructor(image: UIKit.UIImage);
    /**
     * Creates a texture from the specified noise map.
     * @paramLabel data
     * @paramLabel size
     */
    constructor(data: Foundation.Data, size: CoreFoundation.CGSize);
    /**
     * Creates a texture from the specified noise map.
     * @paramLabel data
     * @paramLabel size
     * @paramLabel flipped
     */
    constructor(data: Foundation.Data, size: CoreFoundation.CGSize, flipped: Swift.Bool);
    /**
     * Creates a texture from the specified noise map.
     * @paramLabel data
     * @paramLabel size
     * @paramLabel rowLength
     * @paramLabel alignment
     */
    constructor(data: Foundation.Data, size: CoreFoundation.CGSize, rowLength: Swift.UInt32, alignment: Swift.UInt32);
    /**
     * Creates a new texture by applying a Core Image filter to an existing texture.
     * @paramLabel _
     */
    applying(param1: CoreImage.CIFilter): SKTexture;
    /**
     * Creates a normal map texture by analyzing the contents of an existing texture.
     */
    generatingNormalMap(): SKTexture;
    /**
     * Creates a normal map texture by analyzing the contents of an existing texture.
     * @paramLabel withSmoothness
     * @paramLabel contrast
     */
    generatingNormalMap(withSmoothness: CoreGraphics.CGFloat, contrast: CoreGraphics.CGFloat): SKTexture;
    /**
     * Gets a rectangle that defines the portion of the texture used to render its image.
     */
    textureRect(): CoreFoundation.CGRect;
    /**
     * Gets the size of the texture.
     */
    size(): CoreFoundation.CGSize;
    /**
     * The filtering mode used when the size of a sprite drawn with the texture is not drawn at the texture’s native size.
     */
    filteringMode: SpriteKit.SKTextureFilteringMode
    /**
     * A Boolean value that indicates whether the texture attempts to generate mipmaps.
     */
    usesMipmaps: Swift.Bool
    /**
     * Returns the texture’s image data as a Quartz 2D image.
     */
    cgImage(): CoreGraphics.CGImage;
    /**
     * Load the data of multiple textures into memory.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    static preload(param1: SpriteKit.SKTexture[], withCompletionHandler: (param0: void)=> void): void;
    /**
     * Load the data of multiple textures into memory.
     * @paramLabel _
     */
    static preload(param1: SpriteKit.SKTexture[]): void;
    /**
     * Load the data of multiple textures into memory.
     * @paramLabel completionHandler
     */
    preload(completionHandler: (param0: void)=> void): void;
    /**
     * Load the data of multiple textures into memory.
     */
    preload(): void;
    /**
     * Creates a texture from the specified noise map.
     */
    constructor();
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}