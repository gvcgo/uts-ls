import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNPhysicsWorld{
    /**
     * Options affecting how SceneKit searches for bodies in a collision, ray, or sweep test, used with the 
 key.
     */
    export class TestSearchMode{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * Searches should return only the first contact found regardless of its position relative to the search parameters.
         */
        static any: SceneKit.SCNPhysicsWorld.TestSearchMode
        /**
         * Searches should return only the closest contact to the beginning of the search.
         */
        static closest: SceneKit.SCNPhysicsWorld.TestSearchMode
        /**
         * Searches should return all contacts matching the search parameters.
         */
        static all: SceneKit.SCNPhysicsWorld.TestSearchMode
    }
}