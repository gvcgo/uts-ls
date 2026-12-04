import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UICollisionBehavior{
    /**
     * The types of edges that participate in collisions for a collision behavior.
     */
    export class Mode{
        /**
         * Creates a collision behavior mode structure with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Specifies that the dynamic items, associated with the collision behavior, collide only with each other and not with specified collision boundaries.
         */
        static items: UIKit.UICollisionBehavior.Mode
        /**
         * Specifies that the dynamic items, associated with the collision behavior, collide only with specified collision boundaries and don’t collide with each other.
         */
        static boundaries: UIKit.UICollisionBehavior.Mode
        /**
         * Specifies that the dynamic items, associated with the collision behavior, collide with each other 
 with specified collision boundaries.
         */
        static everything: UIKit.UICollisionBehavior.Mode
    }
}