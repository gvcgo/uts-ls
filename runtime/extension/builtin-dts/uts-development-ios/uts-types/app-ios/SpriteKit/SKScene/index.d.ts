import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';

/**
 * An object that organizes all of the active SpriteKit content.
 */
export class SKScene extends SpriteKit.SKEffectNode{
    /**
     * Initializes a new scene object.
     * @paramLabel size
     */
    constructor(size: CoreFoundation.CGSize);
    /**
     * Tells you when the scene is presented.
     */
    sceneDidLoad(): void;
    /**
     * The dimensions of the scene, in points.
     */
    size: CoreFoundation.CGSize
    /**
     * A setting that defines how the scene is mapped to the view that presents it.
     */
    scaleMode: SpriteKit.SKSceneScaleMode
    /**
     * The camera node in the scene that determines what part of the scene’s coordinate space is visible in the view.
     */
    camera: SpriteKit.SKCameraNode
    /**
     * A node used to determine the position of the listener for positional audio in the scene.
     */
    listener: SpriteKit.SKNode
    /**
     * The background color of the scene.
     */
    backgroundColor: UIKit.UIColor
    /**
     * A delegate to be called during the animation loop. 
     */
    delegate: SpriteKit.SKSceneDelegate
    /**
     * The point in the view’s frame that corresponds to the scene’s origin.
     */
    anchorPoint: CoreFoundation.CGPoint
    /**
     * The physics simulation associated with the scene.
     */
    physicsWorld: SpriteKit.SKPhysicsWorld
    /**
     * The view that is currently presenting the scene.
     */
    view: SpriteKit.SKView
    /**
     * Converts a point from scene coordinates to view coordinates.
     * @paramLabel fromView
     */
    convertPoint(fromView: CoreFoundation.CGPoint): CoreFoundation.CGPoint;
    /**
     * Converts a point from scene coordinates to view coordinates.
     * @paramLabel toView
     */
    convertPoint(toView: CoreFoundation.CGPoint): CoreFoundation.CGPoint;
    /**
     * Tells your app to perform any app-specific logic to update your scene. 
     * @paramLabel _
     */
    update(param1: Swift.Double): void;
    /**
     * Tells your app to peform any necessary logic after scene actions are evaluated.
     */
    didEvaluateActions(): void;
    /**
     * Tells your app to peform any necessary logic after physics simulations are performed.
     */
    didSimulatePhysics(): void;
    /**
     * Tells your app to peform any necessary logic after constraints are applied.
     */
    didApplyConstraints(): void;
    /**
     * Tells your app to peform any necessary logic after the scene has finished all of the steps required to process animations.
     */
    didFinishUpdate(): void;
    /**
     * Tells you when the scene is presented by a view.
     * @paramLabel to
     */
    didMove(to: SpriteKit.SKView): void;
    /**
     * Tells you when the scene is about to be removed from a view.
     * @paramLabel from
     */
    willMove(from: SpriteKit.SKView): void;
    /**
     * Tells you when the scene’s size has changed.
     * @paramLabel _
     */
    didChangeSize(param1: CoreFoundation.CGSize): void;
    /**
     * Initializes a new scene object.
     */
    constructor();
    /**
     * Initializes a new scene object.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a new scene object.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Initializes a new scene object.
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}