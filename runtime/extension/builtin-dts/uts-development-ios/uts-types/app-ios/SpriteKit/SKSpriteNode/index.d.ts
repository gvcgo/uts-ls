import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * An image or solid color.
 */
export class SKSpriteNode extends SpriteKit.SKNode{
    /**
     * Tells you when to initialize a sprite from an archive.
     * @paramLabel texture
     * @paramLabel size
     */
    constructor(texture: SpriteKit.SKTexture, size: CoreFoundation.CGSize);
    /**
     * Tells you when to initialize a sprite from an archive.
     * @paramLabel texture
     * @paramLabel normalMap
     */
    constructor(texture: SpriteKit.SKTexture, normalMap: SpriteKit.SKTexture);
    /**
     * Tells you when to initialize a sprite from an archive.
     * @paramLabel imageNamed
     * @paramLabel normalMapped
     */
    constructor(imageNamed: Swift.String, normalMapped: Swift.Bool);
    /**
     * Tells you when to initialize a sprite from an archive.
     * @paramLabel texture
     * @paramLabel color
     * @paramLabel size
     */
    constructor(texture: SpriteKit.SKTexture, color: UIKit.UIColor, size: CoreFoundation.CGSize);
    /**
     * Tells you when to initialize a sprite from an archive.
     * @paramLabel texture
     */
    constructor(texture: SpriteKit.SKTexture);
    /**
     * Tells you when to initialize a sprite from an archive.
     * @paramLabel imageNamed
     */
    constructor(imageNamed: Swift.String);
    /**
     * Tells you when to initialize a sprite from an archive.
     * @paramLabel color
     * @paramLabel size
     */
    constructor(color: UIKit.UIColor, size: CoreFoundation.CGSize);
    /**
     * Tells you when to initialize a sprite from an archive.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The texture used to draw the sprite.
     */
    texture: SpriteKit.SKTexture
    /**
     * A texture that specifies the normal map for the sprite.
     */
    normalTexture: SpriteKit.SKTexture
    /**
     * A mask that defines how this sprite is lit by light nodes in the scene.
     */
    lightingBitMask: Swift.UInt32
    /**
     * A mask that defines which lights are occluded by this sprite.
     */
    shadowCastBitMask: Swift.UInt32
    /**
     * A mask that defines which lights add shadows to the sprite.
     */
    shadowedBitMask: Swift.UInt32
    /**
     * Enable nine-part stretching of the sprite's texture.
     */
    centerRect: CoreFoundation.CGRect
    /**
     * A floating-point value that describes how the color is blended with the sprite’s texture.
     */
    colorBlendFactor: CoreGraphics.CGFloat
    /**
     * The sprite’s color.
     */
    color: UIKit.UIColor
    /**
     * The blend mode used to draw the sprite into the parent’s framebuffer.
     */
    blendMode: SpriteKit.SKBlendMode
    /**
     * Defines the point in the sprite that corresponds to the node’s position.
     */
    anchorPoint: CoreFoundation.CGPoint
    /**
     * The dimensions of the sprite, in points.
     */
    size: CoreFoundation.CGSize
    /**
     * Scales the sprite node to a specified size. 
     * @paramLabel to
     */
    scale(to: CoreFoundation.CGSize): void;
    /**
     * A text file that defines code that does custom per-pixel drawing or colorization.
     */
    shader: SpriteKit.SKShader
    /**
     * The values of each attribute associated with the node's attached shader.
     */
    attributeValues: 
    /**
     * Sets the value of a shader attribute.
     * @paramLabel forAttributeNamed
     */
    value(forAttributeNamed: Swift.String): SpriteKit.SKAttributeValue;
    /**
     * Sets an attribute value for an attached shader.
     * @paramLabel _
     * @paramLabel forAttribute
     */
    setValue(param1: SpriteKit.SKAttributeValue, forAttribute: Swift.String): void;
    /**
     * Tells you when to initialize a sprite from an archive.
     */
    constructor();
    /**
     * Tells you when to initialize a sprite from an archive.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Tells you when to initialize a sprite from an archive.
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
    /**
     * A custom playground quick look for this instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}