import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An animation that applies a spring-like force to a layer's properties. 
 */
export class CASpringAnimation extends QuartzCore.CABasicAnimation{
    /**
     * The mass of the object attached to the end of the spring.
     */
    mass: CoreGraphics.CGFloat
    /**
     * The spring stiffness coefficient.
     */
    stiffness: CoreGraphics.CGFloat
    /**
     * Defines how the spring’s motion should be damped due to the forces of friction.
     */
    damping: CoreGraphics.CGFloat
    /**
     * The initial velocity of the object attached to the spring.
     */
    initialVelocity: CoreGraphics.CGFloat
    /**
     * The estimated duration required for the spring system to be considered at rest.
     */
    settlingDuration: Swift.Double
    /**
     * @paramLabel keyPath
     */
    constructor(keyPath: Swift.String);
    constructor();
}