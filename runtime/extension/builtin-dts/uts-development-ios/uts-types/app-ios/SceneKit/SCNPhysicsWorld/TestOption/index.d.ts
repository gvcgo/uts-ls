import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNPhysicsWorld{
    /**
     * Keys in options dictionaries that affect how SceneKit searches for bodies in a collision, ray, or sweep test.
     */
    export class TestOption{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The key for selecting which categories of physics bodies that SceneKit should test for contacts.
         */
        static collisionBitMask: SceneKit.SCNPhysicsWorld.TestOption
        /**
         * The key for selecting the number and order of contacts to be tested.
         */
        static searchMode: SceneKit.SCNPhysicsWorld.TestOption
        /**
         * The key for choosing whether to ignore back-facing polygons in physics shapes when searching for contacts.
         */
        static backfaceCulling: SceneKit.SCNPhysicsWorld.TestOption
    }
}