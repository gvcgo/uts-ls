import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * 3D SceneKit content drawn as a flattened sprite. 
 */
export class SK3DNode extends SpriteKit.SKNode{
    /**
     * Tells you when to initialize a 3D node that has been unarchived.
     * @paramLabel viewportSize
     */
    constructor(viewportSize: CoreFoundation.CGSize);
    /**
     * Tells you when to initialize a 3D node that has been unarchived.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The size of the image rendered by the node.
     */
    viewportSize: CoreFoundation.CGSize
    /**
     * The current scene time.
     */
    sceneTime: Swift.Double
    /**
     * Projects a point from the 3D world coordinate system of the SceneKit scene to the 2D viewport coordinate system of the SpriteKit node.
     * @paramLabel _
     */
    projectPoint(param1: Swift.SIMD3<Swift.Float>): Swift.SIMD3<Swift.Float>;
    /**
     * Unprojects a point from the SpriteKit node’s 2D viewport coordinate system to the 3D world coordinate system of the SceneKit scene.
     * @paramLabel _
     */
    unprojectPoint(param1: Swift.SIMD3<Swift.Float>): Swift.SIMD3<Swift.Float>;
    /**
     * A Boolean value that determines whether the scene is playing.
     */
    isPlaying: Swift.Bool
    /**
     * A Boolean value that determines whether Scene Kit restarts the scene time after all animations in the scene have played.
     */
    loops: Swift.Bool
    /**
     * A Boolean value that determines whether Scene Kit automatically adds lights to a scene.
     */
    autoenablesDefaultLighting: Swift.Bool
    /**
     * Tells you when to initialize a 3D node that has been unarchived.
     */
    constructor();
    /**
     * Tells you when to initialize a 3D node that has been unarchived.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Tells you when to initialize a 3D node that has been unarchived.
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}