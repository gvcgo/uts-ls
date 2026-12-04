import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * A collection of textures optimized for storage and drawing performance. 
 */
export class SKTextureAtlas extends ObjectiveC.NSObject{
    /**
     * Creates a texture atlas from a set of image files.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Creates a texture atlas from a set of image files.
     * @paramLabel dictionary
     */
    constructor(dictionary: );
    /**
     * Creates a texture from data stored in the texture atlas.
     * @paramLabel _
     */
    textureNamed(param1: Swift.String): SpriteKit.SKTexture;
    /**
     * Loads the textures of multiple atlas objects into memory, calling a completion handler after the task completes.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    static preloadTextureAtlases(param1: SpriteKit.SKTextureAtlas[], withCompletionHandler: (param0: void)=> void): void;
    /**
     * Loads the textures of multiple atlas objects into memory, calling a completion handler after the task completes.
     * @paramLabel _
     */
    static preloadTextureAtlases(param1: SpriteKit.SKTextureAtlas[]): void;
    /**
     * Loads the textures of multiple atlases into memory, calling a completion handler after the task completes.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    static preloadTextureAtlasesNamed(param1: Swift.String[], withCompletionHandler: (param0: [Error, SpriteKit.SKTextureAtlas[]])=> void): void;
    /**
     * Loads the textures of multiple atlases into memory, calling a completion handler after the task completes.
     * @paramLabel _
     */
    static preloadTextureAtlasesNamed(param1: Swift.String[]): SpriteKit.SKTextureAtlas[];
    /**
     * Loads an atlas object’s textures into memory, calling a completion handler after the task completes.
     * @paramLabel completionHandler
     */
    preload(completionHandler: (param0: void)=> void): void;
    /**
     * Loads an atlas object’s textures into memory, calling a completion handler after the task completes.
     */
    preload(): void;
    /**
     * The names of the texture images stored in the atlas.
     */
    textureNames: Swift.String[]
    /**
     * Creates a texture atlas from a set of image files.
     */
    constructor();
    /**
     * A custom playground quick look for this instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}