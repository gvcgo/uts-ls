import * as QuartzCore from 'QuartzCore';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * The common interface for attaching animations to nodes, geometries, materials, and other SceneKit objects.
 */
export interface SCNAnimatable<SCNAnimatable> extends NSObjectProtocol{
    /**
     * Adds an animation object for the specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    addAnimation<SCNAnimatable>(param1: SceneKit.SCNAnimationProtocol, forKey: Swift.String): void;
    /**
     * @paramLabel _
     * @paramLabel forKey
     */
    addAnimationPlayer<SCNAnimatable>(param1: SceneKit.SCNAnimationPlayer, forKey: Swift.String): void;
    /**
     * Removes all the animations currently attached to the object.
     */
    removeAllAnimations<SCNAnimatable>(): void;
    /**
     * Removes all the animations currently attached to the object.
     * @paramLabel withBlendOutDuration
     */
    removeAllAnimations<SCNAnimatable>(withBlendOutDuration: CoreGraphics.CGFloat): void;
    /**
     * Removes the animation attached to the object with the specified key, smoothly transitioning out of the animation’s effect.
     * @paramLabel forKey
     */
    removeAnimation<SCNAnimatable>(forKey: Swift.String): void;
    /**
     * Removes the animation attached to the object with the specified key, smoothly transitioning out of the animation’s effect.
     * @paramLabel forKey
     * @paramLabel blendOutDuration
     */
    removeAnimation<SCNAnimatable>(forKey: Swift.String, blendOutDuration: CoreGraphics.CGFloat): void;
    /**
     * An array containing the keys of all animations currently attached to the object.
     */
    animationKeys: Swift.String[]
    /**
     * @paramLabel forKey
     */
    animationPlayer<SCNAnimatable>(forKey: Swift.String): SceneKit.SCNAnimationPlayer;
    /**
     * Removes the animation attached to the object with the specified key, smoothly transitioning out of the animation’s effect.
     * @paramLabel forKey
     * @paramLabel fadeOutDuration
     */
    removeAnimation<SCNAnimatable>(forKey: Swift.String, fadeOutDuration: CoreGraphics.CGFloat): void;
    /**
     * Returns the animation with the specified key.
     * @paramLabel forKey
     */
    animation<SCNAnimatable>(forKey: Swift.String): QuartzCore.CAAnimation;
    /**
     * Pauses the animation attached to the object with the specified key.
     * @paramLabel forKey
     */
    pauseAnimation<SCNAnimatable>(forKey: Swift.String): void;
    /**
     * Resumes a previously paused animation attached to the object with the specified key.
     * @paramLabel forKey
     */
    resumeAnimation<SCNAnimatable>(forKey: Swift.String): void;
    /**
     * @paramLabel _
     * @paramLabel forKey
     */
    setAnimationSpeed<SCNAnimatable>(param1: CoreGraphics.CGFloat, forKey: Swift.String): void;
    /**
     * Returns a Boolean value indicating whether the animation attached to the object with the specified key is paused.
     * @paramLabel forKey
     */
    isAnimationPaused<SCNAnimatable>(forKey: Swift.String): Swift.Bool;
}