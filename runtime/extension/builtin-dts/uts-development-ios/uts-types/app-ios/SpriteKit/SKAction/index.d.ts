import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as SpriteKit from 'SpriteKit';
import * as Swift from 'Swift';

/**
 * An object that is run by a node to change its structure or content.
 */
export class SKAction extends ObjectiveC.NSObject{
    /**
     * The duration required to complete an action.
     */
    duration: Swift.Double
    /**
     * A setting that controls the speed curve of an animation.
     */
    timingMode: SpriteKit.SKActionTimingMode
    /**
     * A block used to customize the timing function.
     */
    timingFunction: (param0: (Swift.Float))=> Swift.Float
    /**
     * A speed factor that modifies how fast an action runs.
     */
    speed: CoreGraphics.CGFloat
    /**
     * Creates an action that reverses the behavior of another action.
     */
    reversed(): SpriteKit.SKAction;
    /**
     * Creates an action of the given name from an action file with a new duration.
     */
    constructor();
    /**
     * Creates an action that moves a node to a new position.
     * @paramLabel by
     * @paramLabel duration
     */
    static move(by: CoreFoundation.CGVector, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that moves a node relative to its current position.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel duration
     */
    static moveBy(x: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that moves a node to a new position.
     * @paramLabel to
     * @paramLabel duration
     */
    static move(to: CoreFoundation.CGPoint, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that moves a node vertically.
     * @paramLabel x
     * @paramLabel duration
     */
    static moveTo(x: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that moves a node vertically.
     * @paramLabel y
     * @paramLabel duration
     */
    static moveTo(y: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that rotates the node to an absolute value.
     * @paramLabel byAngle
     * @paramLabel duration
     */
    static rotate(byAngle: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that rotates the node to an absolute value.
     * @paramLabel toAngle
     * @paramLabel duration
     */
    static rotate(toAngle: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that rotates the node to an absolute value.
     * @paramLabel toAngle
     * @paramLabel duration
     * @paramLabel shortestUnitArc
     */
    static rotate(toAngle: CoreGraphics.CGFloat, duration: Swift.Double, shortestUnitArc: Swift.Bool): SpriteKit.SKAction;
    /**
     * Creates an action that changes the width and height of a sprite to a new absolute value.
     * @paramLabel byWidth
     * @paramLabel height
     * @paramLabel duration
     */
    static resize(byWidth: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the width and height of a sprite to a new absolute value.
     * @paramLabel toWidth
     * @paramLabel height
     * @paramLabel duration
     */
    static resize(toWidth: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the width and height of a sprite to a new absolute value.
     * @paramLabel toWidth
     * @paramLabel duration
     */
    static resize(toWidth: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the width and height of a sprite to a new absolute value.
     * @paramLabel toHeight
     * @paramLabel duration
     */
    static resize(toHeight: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the x and y scale values of a node.
     * @paramLabel by
     * @paramLabel duration
     */
    static scale(by: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the x scale value of a node to a new value.
     * @paramLabel by
     * @paramLabel y
     * @paramLabel duration
     */
    static scaleX(by: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the x and y scale values of a node.
     * @paramLabel to
     * @paramLabel duration
     */
    static scale(to: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the x scale value of a node to a new value.
     * @paramLabel to
     * @paramLabel y
     * @paramLabel duration
     */
    static scaleX(to: CoreGraphics.CGFloat, y: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the x scale value of a node to a new value.
     * @paramLabel to
     * @paramLabel duration
     */
    static scaleX(to: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the y scale value of a node to a new value.
     * @paramLabel to
     * @paramLabel duration
     */
    static scaleY(to: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the x and y scale values of a node.
     * @paramLabel to
     * @paramLabel duration
     */
    static scale(to: CoreFoundation.CGSize, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that runs a collection of actions sequentially.
     * @paramLabel _
     */
    static sequence(param1: SpriteKit.SKAction[]): SpriteKit.SKAction;
    /**
     * Creates an action that runs a collection of actions in parallel.
     * @paramLabel _
     */
    static group(param1: SpriteKit.SKAction[]): SpriteKit.SKAction;
    /**
     * @paramLabel _
     * @paramLabel count
     */
    static repeat(param1: SpriteKit.SKAction, count: Swift.Int): SpriteKit.SKAction;
    /**
     * Creates an action that repeats another action forever.
     * @paramLabel _
     */
    static repeatForever(param1: SpriteKit.SKAction): SpriteKit.SKAction;
    /**
     * Creates an action that changes the alpha value of the node to 
.
     * @paramLabel withDuration
     */
    static fadeIn(withDuration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the alpha value of the node to 
.
     * @paramLabel withDuration
     */
    static fadeOut(withDuration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that adjusts the alpha value of a node to a new value.
     * @paramLabel by
     * @paramLabel duration
     */
    static fadeAlpha(by: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that adjusts the alpha value of a node to a new value.
     * @paramLabel to
     * @paramLabel duration
     */
    static fadeAlpha(to: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that hides a node.
     */
    static hide(): SpriteKit.SKAction;
    /**
     * Creates an action that makes a node visible.
     */
    static unhide(): SpriteKit.SKAction;
    /**
     * Creates an action that changes a sprite’s texture, possibly resizing the sprite.
     * @paramLabel _
     */
    static setTexture(param1: SpriteKit.SKTexture): SpriteKit.SKAction;
    /**
     * Creates an action that changes a sprite’s normal texture, possibly resizing the sprite.
     * @paramLabel _
     */
    static setNormalTexture(param1: SpriteKit.SKTexture): SpriteKit.SKAction;
    /**
     * Creates an action that changes a sprite’s texture, possibly resizing the sprite.
     * @paramLabel _
     * @paramLabel resize
     */
    static setTexture(param1: SpriteKit.SKTexture, resize: Swift.Bool): SpriteKit.SKAction;
    /**
     * Creates an action that changes a sprite’s normal texture, possibly resizing the sprite.
     * @paramLabel _
     * @paramLabel resize
     */
    static setNormalTexture(param1: SpriteKit.SKTexture, resize: Swift.Bool): SpriteKit.SKAction;
    /**
     * Creates an action to distort a node through a sequence of 
 objects.
     * @paramLabel with
     * @paramLabel timePerFrame
     */
    static animate(_with: SpriteKit.SKTexture[], timePerFrame: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action to distort a node through a sequence of 
 objects.
     * @paramLabel withNormalTextures
     * @paramLabel timePerFrame
     */
    static animate(withNormalTextures: SpriteKit.SKTexture[], timePerFrame: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action to distort a node through a sequence of 
 objects.
     * @paramLabel with
     * @paramLabel timePerFrame
     * @paramLabel resize
     * @paramLabel restore
     */
    static animate(_with: SpriteKit.SKTexture[], timePerFrame: Swift.Double, resize: Swift.Bool, restore: Swift.Bool): SpriteKit.SKAction;
    /**
     * Creates an action to distort a node through a sequence of 
 objects.
     * @paramLabel withNormalTextures
     * @paramLabel timePerFrame
     * @paramLabel resize
     * @paramLabel restore
     */
    static animate(withNormalTextures: SpriteKit.SKTexture[], timePerFrame: Swift.Double, resize: Swift.Bool, restore: Swift.Bool): SpriteKit.SKAction;
    /**
     * Creates an action that plays a sound.
     * @paramLabel _
     * @paramLabel waitForCompletion
     */
    static playSoundFileNamed(param1: Swift.String, waitForCompletion: Swift.Bool): SpriteKit.SKAction;
    /**
     * Creates an action that animates a sprite’s blend factor.
     * @paramLabel with
     * @paramLabel colorBlendFactor
     * @paramLabel duration
     */
    static colorize(_with: UIKit.UIColor, colorBlendFactor: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that animates a sprite’s blend factor.
     * @paramLabel withColorBlendFactor
     * @paramLabel duration
     */
    static colorize(withColorBlendFactor: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that animates a change of a physics field’s falloff to a value relative to the existing value.
     * @paramLabel to
     * @paramLabel duration
     */
    static falloff(to: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that animates a change of a physics field’s falloff to a value relative to the existing value.
     * @paramLabel by
     * @paramLabel duration
     */
    static falloff(by: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that moves the node at a specified speed along a path.
     * @paramLabel _
     * @paramLabel duration
     */
    static follow(param1: CoreGraphics.CGPath, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that moves the node at a specified speed along a path.
     * @paramLabel _
     * @paramLabel asOffset
     * @paramLabel orientToPath
     * @paramLabel duration
     */
    static follow(param1: CoreGraphics.CGPath, asOffset: Swift.Bool, orientToPath: Swift.Bool, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that moves the node at a specified speed along a path.
     * @paramLabel _
     * @paramLabel speed
     */
    static follow(param1: CoreGraphics.CGPath, speed: CoreGraphics.CGFloat): SpriteKit.SKAction;
    /**
     * Creates an action that moves the node at a specified speed along a path.
     * @paramLabel _
     * @paramLabel asOffset
     * @paramLabel orientToPath
     * @paramLabel speed
     */
    static follow(param1: CoreGraphics.CGPath, asOffset: Swift.Bool, orientToPath: Swift.Bool, speed: CoreGraphics.CGFloat): SpriteKit.SKAction;
    /**
     * Creates an action that changes how fast the node executes actions.
     * @paramLabel by
     * @paramLabel duration
     */
    static speed(by: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes how fast the node executes actions.
     * @paramLabel to
     * @paramLabel duration
     */
    static speed(to: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that performs an inverse kinematic reach.
     * @paramLabel to
     * @paramLabel rootNode
     * @paramLabel duration
     */
    static reach(to: CoreFoundation.CGPoint, rootNode: SpriteKit.SKNode, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that performs an inverse kinematic reach.
     * @paramLabel to
     * @paramLabel rootNode
     * @paramLabel velocity
     */
    static reach(to: CoreFoundation.CGPoint, rootNode: SpriteKit.SKNode, velocity: CoreGraphics.CGFloat): SpriteKit.SKAction;
    /**
     * Creates an action that performs an inverse kinematic reach.
     * @paramLabel to
     * @paramLabel rootNode
     * @paramLabel duration
     */
    static reach(to: SpriteKit.SKNode, rootNode: SpriteKit.SKNode, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that performs an inverse kinematic reach.
     * @paramLabel to
     * @paramLabel rootNode
     * @paramLabel velocity
     */
    static reach(to: SpriteKit.SKNode, rootNode: SpriteKit.SKNode, velocity: CoreGraphics.CGFloat): SpriteKit.SKAction;
    /**
     * Creates an action that animates a change of a physics field’s strength to a value relative to the existing value.
     * @paramLabel to
     * @paramLabel duration
     */
    static strength(to: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that animates a change of a physics field’s strength to a value relative to the existing value.
     * @paramLabel by
     * @paramLabel duration
     */
    static strength(by: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that idles for a randomized period of time.
     * @paramLabel forDuration
     */
    static wait(forDuration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that idles for a randomized period of time.
     * @paramLabel forDuration
     * @paramLabel withRange
     */
    static wait(forDuration: Swift.Double, withRange: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that removes the node from its parent.
     */
    static removeFromParent(): SpriteKit.SKAction;
    /**
     * Creates an action that calls a method on an object.
     * @paramLabel _
     * @paramLabel onTarget
     */
    static perform(param1: ObjectiveC.Selector, onTarget: any): SpriteKit.SKAction;
    /**
     * Creates an action that executes a block on a specific dispatch queue.
     * @paramLabel _
     */
    static run(param1: (param0: void)=> void): SpriteKit.SKAction;
    /**
     * Creates an action that executes a block on a specific dispatch queue.
     * @paramLabel _
     * @paramLabel queue
     */
    static run(param1: (param0: void)=> void, queue: Dispatch.DispatchQueue): SpriteKit.SKAction;
    /**
     * Creates an action that executes a block on a specific dispatch queue.
     * @paramLabel _
     * @paramLabel onChildWithName
     */
    static run(param1: SpriteKit.SKAction, onChildWithName: Swift.String): SpriteKit.SKAction;
    /**
     * Creates an action that executes a block over a duration.
     * @paramLabel withDuration
     * @paramLabel actionBlock
     */
    static customAction(withDuration: Swift.Double, actionBlock: (param0: [SpriteKit.SKNode, CoreGraphics.CGFloat])=> void): SpriteKit.SKAction;
    /**
     * Creates an action of the given name from an action file with a new duration.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Creates an action of the given name from an action file with a new duration.
     * @paramLabel named
     * @paramLabel duration
     */
    constructor(named: Swift.String, duration: Swift.Double);
    /**
     * Creates an action of the given name from an action file with a new duration.
     * @paramLabel named
     * @paramLabel from
     */
    constructor(named: Swift.String, from: Foundation.URL);
    /**
     * Creates an action of the given name from an action file with a new duration.
     * @paramLabel named
     * @paramLabel from
     * @paramLabel duration
     */
    constructor(named: Swift.String, from: Foundation.URL, duration: Swift.Double);
    /**
     * Creates an action that changes the charge of a node’s physics body by a relative value.
     * @paramLabel to
     * @paramLabel duration
     */
    static changeCharge(to: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the charge of a node’s physics body by a relative value.
     * @paramLabel by
     * @paramLabel duration
     */
    static changeCharge(by: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the mass of a node’s physics body by a relative value.
     * @paramLabel to
     * @paramLabel duration
     */
    static changeMass(to: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes the mass of a node’s physics body by a relative value.
     * @paramLabel by
     * @paramLabel duration
     */
    static changeMass(by: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that applies a force to a specific point on a node’s physics body.
     * @paramLabel _
     * @paramLabel duration
     */
    static applyForce(param1: CoreFoundation.CGVector, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that applies a force to a specific point on a node’s physics body.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel duration
     */
    static applyForce(param1: CoreFoundation.CGVector, at: CoreFoundation.CGPoint, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that applies a torque to a node’s physics body.
     * @paramLabel _
     * @paramLabel duration
     */
    static applyTorque(param1: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that applies an impulse to a specific point of a node’s physics body.
     * @paramLabel _
     * @paramLabel duration
     */
    static applyImpulse(param1: CoreFoundation.CGVector, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that applies an impulse to a specific point of a node’s physics body.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel duration
     */
    static applyImpulse(param1: CoreFoundation.CGVector, at: CoreFoundation.CGPoint, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that applies an angular impulse to a node’s physics body.
     * @paramLabel _
     * @paramLabel duration
     */
    static applyAngularImpulse(param1: CoreGraphics.CGFloat, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that tells an audio node to start playback.
     */
    static play(): SpriteKit.SKAction;
    /**
     * Creates an action that tells an audio node to pause playback.
     */
    static pause(): SpriteKit.SKAction;
    /**
     * Creates an action that tells an audio node to stop playback.
     */
    static stop(): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s playback rate by a relative amount.
     * @paramLabel to
     * @paramLabel duration
     */
    static changePlaybackRate(to: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s playback rate by a relative amount.
     * @paramLabel by
     * @paramLabel duration
     */
    static changePlaybackRate(by: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s volume by a relative value.
     * @paramLabel to
     * @paramLabel duration
     */
    static changeVolume(to: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s volume by a relative value.
     * @paramLabel by
     * @paramLabel duration
     */
    static changeVolume(by: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action to distort a node based using an 
 object.  
     * @paramLabel to
     * @paramLabel duration
     */
    static warp(to: SpriteKit.SKWarpGeometry, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action to distort a node through a sequence of 
 objects.
     * @paramLabel withWarps
     * @paramLabel times
     */
    static animate(withWarps: SpriteKit.SKWarpGeometry[], times: Foundation.NSNumber[]): SpriteKit.SKAction;
    /**
     * Creates an action to distort a node through a sequence of 
 objects.
     * @paramLabel withWarps
     * @paramLabel times
     * @paramLabel restore
     */
    static animate(withWarps: SpriteKit.SKWarpGeometry[], times: Foundation.NSNumber[], restore: Swift.Bool): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s stereo panning by a relative value.
     * @paramLabel to
     * @paramLabel duration
     */
    static stereoPan(to: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s stereo panning by a relative value.
     * @paramLabel by
     * @paramLabel duration
     */
    static stereoPan(by: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s reverb by a relative value.
     * @paramLabel to
     * @paramLabel duration
     */
    static changeReverb(to: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s reverb by a relative value.
     * @paramLabel by
     * @paramLabel duration
     */
    static changeReverb(by: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s obstruction by a relative value.
     * @paramLabel to
     * @paramLabel duration
     */
    static changeObstruction(to: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s obstruction by a relative value.
     * @paramLabel by
     * @paramLabel duration
     */
    static changeObstruction(by: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s occlusion by a relative value.
     * @paramLabel to
     * @paramLabel duration
     */
    static changeOcclusion(to: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
    /**
     * Creates an action that changes an audio node’s occlusion by a relative value.
     * @paramLabel by
     * @paramLabel duration
     */
    static changeOcclusion(by: Swift.Float, duration: Swift.Double): SpriteKit.SKAction;
}