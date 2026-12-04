import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object that applies field-based physics to dynamic items.   
 */
export class UIFieldBehavior extends UIKit.UIDynamicBehavior{
    /**
     * Associates the field behavior with the specified dynamic item.
     * @paramLabel _
     */
    addItem(param1: UIKit.UIDynamicItem): void;
    /**
     * Removes the field behavior from the specified dynamic item.
     * @paramLabel _
     */
    removeItem(param1: UIKit.UIDynamicItem): void;
    /**
     * The dynamic items associated with the current field behavior.
     */
    items: UIKit.UIDynamicItem[]
    /**
     * The position of the field in the reference coordinate system.
     */
    position: CoreFoundation.CGPoint
    /**
     * The shape of the field.
     */
    region: UIKit.UIRegion
    /**
     * The strength of the field.
     */
    strength: CoreGraphics.CGFloat
    /**
     * The rate of decay for the field strength. 
     */
    falloff: CoreGraphics.CGFloat
    /**
     * The minimum distance at which to start calculating new values for the field. 
     */
    minimumRadius: CoreGraphics.CGFloat
    /**
     * The direction of motion for a linear field.
     */
    direction: CoreFoundation.CGVector
    /**
     * The smoothness of the noise used to generate the field.
     */
    smoothness: CoreGraphics.CGFloat
    /**
     * The rate at which the animation should proceed.
     */
    animationSpeed: CoreGraphics.CGFloat
    /**
     * Creates and returns a field behavior for slowing an object’s velocity.
     */
    static dragField(): UIFieldBehavior;
    /**
     * Creates and returns a field behavior object that applies a rotational force relative to the field’s position. 
     */
    static vortexField(): UIFieldBehavior;
    /**
     * Creates and returns a field behavior object that models a radial gravitational force. 
     * @paramLabel position
     */
    static radialGravityField(position: CoreFoundation.CGPoint): UIFieldBehavior;
    /**
     * Creates and returns a field behavior object that models a linear gravitational force. 
     * @paramLabel direction
     */
    static linearGravityField(direction: CoreFoundation.CGVector): UIFieldBehavior;
    /**
     * Creates and returns a field behavior object that applies a directional velocity to items.
     * @paramLabel direction
     */
    static velocityField(direction: CoreFoundation.CGVector): UIFieldBehavior;
    /**
     * Creates and returns a field behavior object that applies random noise to other forces. 
     * @paramLabel smoothness
     * @paramLabel animationSpeed
     */
    static noiseField(smoothness: CoreGraphics.CGFloat, animationSpeed: CoreGraphics.CGFloat): UIFieldBehavior;
    /**
     * Creates and returns a field behavior object that applies noise to an item in motion.
     * @paramLabel smoothness
     * @paramLabel animationSpeed
     */
    static turbulenceField(smoothness: CoreGraphics.CGFloat, animationSpeed: CoreGraphics.CGFloat): UIFieldBehavior;
    /**
     * Creates and returns a spring field behavior. 
     */
    static springField(): UIFieldBehavior;
    /**
     * Creates and returns a field behavior object that interacts with charged items.
     */
    static electricField(): UIFieldBehavior;
    /**
     * Creates and returns a field behavior that interacts with charged items.
     */
    static magneticField(): UIFieldBehavior;
    /**
     * Creates and returns a field behavior object that applies an app-specified field to items. 
     * @paramLabel evaluationBlock
     */
    static field(evaluationBlock: (param0: [UIKit.UIFieldBehavior, CoreFoundation.CGPoint, CoreFoundation.CGVector, CoreGraphics.CGFloat, CoreGraphics.CGFloat, Swift.Double])=> CoreFoundation.CGVector): UIFieldBehavior;
}