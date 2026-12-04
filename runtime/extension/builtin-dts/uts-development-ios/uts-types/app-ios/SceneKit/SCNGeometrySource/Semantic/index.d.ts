import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNGeometrySource{
    export class Semantic{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The semantic for vertex position data.
         */
        static vertex: SceneKit.SCNGeometrySource.Semantic
        /**
         * The semantic for surface normal data.
         */
        static normal: SceneKit.SCNGeometrySource.Semantic
        /**
         * The semantic for per-vertex color data.
         */
        static color: SceneKit.SCNGeometrySource.Semantic
        /**
         * The semantic for texture coordinate data.
         */
        static texcoord: SceneKit.SCNGeometrySource.Semantic
        /**
         * The semantic for surface tangent vector data.
         */
        static tangent: SceneKit.SCNGeometrySource.Semantic
        /**
         * The semantic for vertex crease data, used for subdividing surfaces.
         */
        static vertexCrease: SceneKit.SCNGeometrySource.Semantic
        /**
         * The semantic for edge crease data, used for subdividing surfaces.
         */
        static edgeCrease: SceneKit.SCNGeometrySource.Semantic
        /**
         * The semantic for bone weight data, used for skeletal animation of skinned surfaces.
         */
        static boneWeights: SceneKit.SCNGeometrySource.Semantic
        /**
         * The semantic for bone index data, used for skeletal animation of skinned surfaces.
         */
        static boneIndices: SceneKit.SCNGeometrySource.Semantic
    }
}