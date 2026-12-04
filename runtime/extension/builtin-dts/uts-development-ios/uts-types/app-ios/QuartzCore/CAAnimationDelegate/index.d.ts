import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

/**
 * Methods your app can implement to respond when animations start and stop.
 */
export interface CAAnimationDelegate<CAAnimationDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate the animation has started. 
     * @paramLabel _
     */
    animationDidStart<CAAnimationDelegate>(param1: QuartzCore.CAAnimation): void;
    /**
     * Tells the delegate the animation has ended. 
     * @paramLabel _
     * @paramLabel finished
     */
    animationDidStop<CAAnimationDelegate>(param1: QuartzCore.CAAnimation, finished: Swift.Bool): void;
}