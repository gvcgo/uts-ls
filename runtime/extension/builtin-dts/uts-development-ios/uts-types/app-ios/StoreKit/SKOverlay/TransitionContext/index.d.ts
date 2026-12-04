import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';

export namespace SKOverlay{
    /**
     * A context object you can use to animate UI changes while the platform presents or dismisses an overlay.
     */
    export class TransitionContext extends ObjectiveC.NSObject{
        /**
         * Adds a closure you can use to animate view properties.
         * @paramLabel _
         */
        addAnimation(param1: (param0: void)=> void): void;
        /**
         * The size and location of the overlay before the transition.
         */
        startFrame: CoreFoundation.CGRect
        /**
         * The size and location of the overlay at the end of the transition.
         */
        endFrame: CoreFoundation.CGRect
    }
}