import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * A 3D mesh describing face topology for use in face-tracking AR sessions.
 */
export class ARFaceGeometry extends ObjectiveC.NSObject{
    /**
     * The number of triangles described by the 
 buffer.
     */
    triangleCount: Swift.Int
    /**
     * Creates a face geometry matching the facial expression described in the specified dictionary.
     * @paramLabel blendShapes
     */
    constructor(blendShapes: );
    /**
     * An array of vertex positions for each point in the face mesh.
     */
    vertices: Swift.SIMD3<Swift.Float>[]
    /**
     * An array of texture coordinate values for each point in the face mesh.
     */
    textureCoordinates: Swift.SIMD2<Swift.Float>[]
    /**
     * An array of indices describing the triangle mesh formed by the face geometry's vertex data. 
     */
    triangleIndices: Swift.Int16[]
}