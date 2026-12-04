import * as ObjectiveC from 'ObjectiveC';
import * as SpriteKit from 'SpriteKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A specification of the degree of freedom when solving inverse kinematics.
 */
export class SKReachConstraints extends ObjectiveC.NSObject{
    /**
     * The minimum angle that the node can have after it is rotated by a reach event.
     */
    lowerAngleLimit: CoreGraphics.CGFloat
    /**
     * The maximum angle that the node can have after it is rotated by a reach event.
     */
    upperAngleLimit: CoreGraphics.CGFloat
    /**
     * Initializes a new reach constraint object.
     * @paramLabel lowerAngleLimit
     * @paramLabel upperAngleLimit
     */
    constructor(lowerAngleLimit: CoreGraphics.CGFloat, upperAngleLimit: CoreGraphics.CGFloat);
    /**
     * Initializes a new reach constraint object.
     */
    constructor();
}