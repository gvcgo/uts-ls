import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNPhysicsShape{
    /**
     * Values for the 
 key specifying the level of detail that SceneKit uses when creating a physics shape based on a geometry.
     */
    export class ShapeType{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The physics shape is the smallest box containing the geometry.
         */
        static boundingBox: SceneKit.SCNPhysicsShape.ShapeType
        /**
         * The physics shape is a convex polyhedron roughly enclosing the geometry.
         */
        static convexHull: SceneKit.SCNPhysicsShape.ShapeType
        /**
         * The physics shape is a concave polyhedron closely following the surface of the geometry.
         */
        static concavePolyhedron: SceneKit.SCNPhysicsShape.ShapeType
    }
}