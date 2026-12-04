import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * A 3D mesh describing the shape of a detected plane in world-tracking AR sessions.
 */
export class ARPlaneGeometry extends ObjectiveC.NSObject{
    /**
     * The number of triangles described by the 
 buffer.
     */
    triangleCount: Swift.Int
    /**
     * An array of vertex positions for each point in the plane mesh.
     */
    vertices: Swift.SIMD3<Swift.Float>[]
    /**
     * An array of texture coordinate values for each point in the plane mesh.
     */
    textureCoordinates: Swift.SIMD2<Swift.Float>[]
    /**
     * An array of indices describing the triangle mesh formed by the plane geometry's vertex data. 
     */
    triangleIndices: Swift.Int16[]
    /**
     * An array of vertex positions for each point along the plane's boundary.
     */
    boundaryVertices: Swift.SIMD3<Swift.Float>[]
}