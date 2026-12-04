import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';

/**
 * A simple, reusable animation that changes attributes of any node you attach it to.
 */
export class SCNAction extends ObjectiveC.NSObject{
    /**
     * The duration required to complete an action.
     */
    duration: Swift.Double
    /**
     * The timing mode used to execute an action.
     */
    timingMode: SceneKit.SCNActionTimingMode
    /**
     * A block SceneKit calls to determine the action’s animation timing.
     */
    timingFunction: (param0: (Swift.Float))=> Swift.Float
    /**
     * A speed factor that modifies how fast an action runs.
     */
    speed: CoreGraphics.CGFloat
    /**
     * Creates an action that reverses the behavior of another action.
     */
    reversed(): SceneKit.SCNAction;
    /**
     * Creates an action that moves a node relative to its current position.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     * @paramLabel duration
     */
    static moveBy(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, z: CoreGraphics.CGFloat, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that moves a node to a new position.
     * @paramLabel by
     * @paramLabel duration
     */
    static move(by: SceneKit.SCNVector3, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that moves a node to a new position.
     * @paramLabel to
     * @paramLabel duration
     */
    static move(to: SceneKit.SCNVector3, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that rotates the node in each of the three principal axes by angles relative to its current orientation.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     * @paramLabel duration
     */
    static rotateBy(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, z: CoreGraphics.CGFloat, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that rotates the node to absolute angles in each of the three principal axes.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     * @paramLabel duration
     */
    static rotateTo(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, z: CoreGraphics.CGFloat, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that rotates the node to absolute angles in each of the three principal axes.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     * @paramLabel duration
     * @paramLabel usesShortestUnitArc
     */
    static rotateTo(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, z: CoreGraphics.CGFloat, duration: Swift.Double, usesShortestUnitArc: Swift.Bool): SceneKit.SCNAction;
    /**
     * Creates an action that rotates the node to an absolute angle around a specified axis.
     * @paramLabel by
     * @paramLabel around
     * @paramLabel duration
     */
    static rotate(by: CoreGraphics.CGFloat, around: SceneKit.SCNVector3, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that rotates the node to an absolute angle around a specified axis.
     * @paramLabel toAxisAngle
     * @paramLabel duration
     */
    static rotate(toAxisAngle: SceneKit.SCNVector4, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that uniformly changes the scale factor of a node to an absolute value.
     * @paramLabel by
     * @paramLabel duration
     */
    static scale(by: CoreGraphics.CGFloat, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that uniformly changes the scale factor of a node to an absolute value.
     * @paramLabel to
     * @paramLabel duration
     */
    static scale(to: CoreGraphics.CGFloat, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that runs a collection of actions sequentially.
     * @paramLabel _
     */
    static sequence(param1: SceneKit.SCNAction[]): SceneKit.SCNAction;
    /**
     * Creates an action that runs a collection of actions in parallel.
     * @paramLabel _
     */
    static group(param1: SceneKit.SCNAction[]): SceneKit.SCNAction;
    /**
     * @paramLabel _
     * @paramLabel count
     */
    static repeat(param1: SceneKit.SCNAction, count: Swift.Int): SceneKit.SCNAction;
    /**
     * Creates an action that repeats another action forever.
     * @paramLabel _
     */
    static repeatForever(param1: SceneKit.SCNAction): SceneKit.SCNAction;
    /**
     * Creates an action that changes the opacity of the node to 
.
     * @paramLabel duration
     */
    static fadeIn(duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that changes the opacity of the node to 
.
     * @paramLabel duration
     */
    static fadeOut(duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that adjusts the opacity of a node to a new value.
     * @paramLabel by
     * @paramLabel duration
     */
    static fadeOpacity(by: CoreGraphics.CGFloat, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that adjusts the opacity of a node to a new value.
     * @paramLabel to
     * @paramLabel duration
     */
    static fadeOpacity(to: CoreGraphics.CGFloat, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that hides a node.
     */
    static hide(): SceneKit.SCNAction;
    /**
     * Creates an action that ensures a node is not hidden.
     */
    static unhide(): SceneKit.SCNAction;
    /**
     * Creates an action that idles for a randomized period of time.
     * @paramLabel duration
     */
    static wait(duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that idles for a randomized period of time.
     * @paramLabel duration
     * @paramLabel withRange
     */
    static wait(duration: Swift.Double, withRange: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that removes the node from its parent.
     */
    static removeFromParentNode(): SceneKit.SCNAction;
    /**
     * Creates an action that executes a block on a specific dispatch queue.
     * @paramLabel _
     */
    static run(param1: (param0: (SceneKit.SCNNode))=> void): SceneKit.SCNAction;
    /**
     * Creates an action that executes a block on a specific dispatch queue.
     * @paramLabel _
     * @paramLabel queue
     */
    static run(param1: (param0: (SceneKit.SCNNode))=> void, queue: Dispatch.DispatchQueue): SceneKit.SCNAction;
    /**
     * Creates an action that executes a JavaScript script periodically over a specified duration.
     * @paramLabel withScript
     * @paramLabel duration
     */
    static javaScriptAction(withScript: Swift.String, duration: Swift.Double): SceneKit.SCNAction;
    /**
     * Creates an action that executes a block periodically over a specified duration.
     * @paramLabel duration
     * @paramLabel action
     */
    static customAction(duration: Swift.Double, action: (param0: [SceneKit.SCNNode, CoreGraphics.CGFloat])=> void): SceneKit.SCNAction;
    /**
     * Creates an action that plays an audio source.
     * @paramLabel _
     * @paramLabel waitForCompletion
     */
    static playAudio(param1: SceneKit.SCNAudioSource, waitForCompletion: Swift.Bool): SceneKit.SCNAction;
    constructor();
}