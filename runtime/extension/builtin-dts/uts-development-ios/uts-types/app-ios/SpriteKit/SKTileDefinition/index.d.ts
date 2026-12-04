import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A single tile that can be repeated in a tile map. 
 */
export class SKTileDefinition extends ObjectiveC.NSObject{
    /**
     * Initializes a new tile definition with an array of textures for animation. 
     * @paramLabel texture
     */
    constructor(texture: SpriteKit.SKTexture);
    /**
     * Initializes a new tile definition with an array of textures for animation. 
     * @paramLabel texture
     * @paramLabel size
     */
    constructor(texture: SpriteKit.SKTexture, size: CoreFoundation.CGSize);
    /**
     * Initializes a new tile definition with an array of textures for animation. 
     * @paramLabel texture
     * @paramLabel normalTexture
     * @paramLabel size
     */
    constructor(texture: SpriteKit.SKTexture, normalTexture: SpriteKit.SKTexture, size: CoreFoundation.CGSize);
    /**
     * Initializes a new tile definition with an array of textures for animation. 
     * @paramLabel textures
     * @paramLabel size
     * @paramLabel timePerFrame
     */
    constructor(textures: SpriteKit.SKTexture[], size: CoreFoundation.CGSize, timePerFrame: CoreGraphics.CGFloat);
    /**
     * Initializes a new tile definition with an array of textures for animation. 
     * @paramLabel textures
     * @paramLabel normalTextures
     * @paramLabel size
     * @paramLabel timePerFrame
     */
    constructor(textures: SpriteKit.SKTexture[], normalTextures: SpriteKit.SKTexture[], size: CoreFoundation.CGSize, timePerFrame: CoreGraphics.CGFloat);
    /**
     * An array of 
 objects that defines the tile definition object's content. 
     */
    textures: SpriteKit.SKTexture[]
    /**
     * An array of 
 objects used to generate the normals for the tile to simulate 3D lighting.
     */
    normalTextures: SpriteKit.SKTexture[]
    /**
     * A dictionary containing arbitrary data.
     */
    userData: Foundation.NSMutableDictionary
    /**
     * A name associated with the tile definition.
     */
    name: Swift.String
    /**
     * The size of the tile definition in points. 
     */
    size: CoreFoundation.CGSize
    /**
     * The duration, in seconds, that each texture in the textures array is displayed before switching to the next texture in the sequence.
     */
    timePerFrame: CoreGraphics.CGFloat
    /**
     * The placement weight of the tile definition. 
     */
    placementWeight: Swift.Int
    /**
     * The rotation of the tile definition in 90˚ increments. 
     */
    rotation: SpriteKit.SKTileDefinitionRotation
    /**
     * A Boolean that flips the definition’s image horizontally.
     */
    flipVertically: Swift.Bool
    /**
     * A Boolean that flips the definition’s image vertically.
     */
    flipHorizontally: Swift.Bool
    /**
     * Initializes a new tile definition with an array of textures for animation. 
     */
    constructor();
}