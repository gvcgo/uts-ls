import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIView{
    /**
     * Options for animating views using block objects.
     */
    export class AnimationOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Lay out subviews at commit time so that they are animated along with their parent.
         */
        static layoutSubviews: UIKit.UIView.AnimationOptions
        /**
         * Allow the user to interact with views while they are being animated.
         */
        static allowUserInteraction: UIKit.UIView.AnimationOptions
        /**
         * Start the animation from the current setting associated with an already in-flight animation.
         */
        static beginFromCurrentState: UIKit.UIView.AnimationOptions
        /**
         * Repeat the animation indefinitely.
         */
        static repeat: UIKit.UIView.AnimationOptions
        /**
         * Run the animation backwards and forwards (must be combined with the repeat option).
         */
        static autoreverse: UIKit.UIView.AnimationOptions
        /**
         * Force the animation to use the original duration value specified when the animation was submitted. 
         */
        static overrideInheritedDuration: UIKit.UIView.AnimationOptions
        /**
         * Force the animation to use the original curve value specified when the animation was submitted. 
         */
        static overrideInheritedCurve: UIKit.UIView.AnimationOptions
        /**
         * Animate the views by changing the property values dynamically and redrawing the view. 
         */
        static allowAnimatedContent: UIKit.UIView.AnimationOptions
        /**
         * Hide or show views during a view transition.
         */
        static showHideTransitionViews: UIKit.UIView.AnimationOptions
        /**
         * The option to not inherit the animation type or any options.
         */
        static overrideInheritedOptions: UIKit.UIView.AnimationOptions
        /**
         * Specify an ease-in ease-out curve, which causes the animation to begin slowly, accelerate through the middle of its duration, and then slow again before completing.
         */
        static curveEaseInOut: UIKit.UIView.AnimationOptions
        /**
         * An ease-in curve causes the animation to begin slowly, and then speed up as it progresses.
         */
        static curveEaseIn: UIKit.UIView.AnimationOptions
        /**
         * An ease-out curve causes the animation to begin quickly, and then slow as it completes.
         */
        static curveEaseOut: UIKit.UIView.AnimationOptions
        /**
         * A linear animation curve causes an animation to occur evenly over its duration.
         */
        static curveLinear: UIKit.UIView.AnimationOptions
        /**
         * A transition that flips a view around its vertical axis from left to right (the left side of the view moves toward the front and right side toward the back).
         */
        static transitionFlipFromLeft: UIKit.UIView.AnimationOptions
        /**
         * A transition that flips a view around its vertical axis from right to left (the right side of the view moves toward the front and left side toward the back).
         */
        static transitionFlipFromRight: UIKit.UIView.AnimationOptions
        /**
         * A transition that curls a view up from the bottom.
         */
        static transitionCurlUp: UIKit.UIView.AnimationOptions
        /**
         * A transition that curls a view down from the top.
         */
        static transitionCurlDown: UIKit.UIView.AnimationOptions
        /**
         * A transition that dissolves from one view to the next.
         */
        static transitionCrossDissolve: UIKit.UIView.AnimationOptions
        /**
         * A transition that flips a view around its horizontal axis from top to bottom (the top side of the view moves toward the front and the bottom side toward the back).
         */
        static transitionFlipFromTop: UIKit.UIView.AnimationOptions
        /**
         * A transition that flips a view around its horizontal axis from bottom to top (the bottom side of the view moves toward the front and the top side toward the back).
         */
        static transitionFlipFromBottom: UIKit.UIView.AnimationOptions
        /**
         * A frame rate of 60 frames per second.
         */
        static preferredFramesPerSecond60: UIKit.UIView.AnimationOptions
        /**
         * A frame rate of 30 frames per second.
         */
        static preferredFramesPerSecond30: UIKit.UIView.AnimationOptions
    }
}