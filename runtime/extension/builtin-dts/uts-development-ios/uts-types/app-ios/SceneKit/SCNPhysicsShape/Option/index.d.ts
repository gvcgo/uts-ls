import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNPhysicsShape{
    /**
     * Keys for the options dictionary used when creating a physics shape.
     */
    export class Option{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * An option for selecting the level of detail at which to create shapes from geometry.
         */
        static type: SceneKit.SCNPhysicsShape.Option
        /**
         * An option for selecting whether to create a group of independent shapes or combine them into a single shape.
         */
        static keepAsCompound: SceneKit.SCNPhysicsShape.Option
        /**
         * An option for selecting the scale factor of the shape relative to the local coordinate space of the node containing it.
         */
        static scale: SceneKit.SCNPhysicsShape.Option
        static collisionMargin: SceneKit.SCNPhysicsShape.Option
    }
}