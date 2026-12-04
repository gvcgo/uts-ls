export * from "./Semantic"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SceneKit from 'SceneKit';

/**
 * A container for vertex data forming part of the definition for a three-dimensional object, or geometry.
 */
export class SCNGeometrySource extends ObjectiveC.NSObject{
    /**
     * Creates a geometry source whose vertex data resides in the specified Metal buffer, allowing modification through a Metal compute shader.
     * @paramLabel data
     * @paramLabel semantic
     * @paramLabel vectorCount
     * @paramLabel usesFloatComponents
     * @paramLabel componentsPerVector
     * @paramLabel bytesPerComponent
     * @paramLabel dataOffset
     * @paramLabel dataStride
     */
    constructor(data: Foundation.Data, semantic: SceneKit.SCNGeometrySource.Semantic, vectorCount: Swift.Int, usesFloatComponents: Swift.Bool, componentsPerVector: Swift.Int, bytesPerComponent: Swift.Int, dataOffset: Swift.Int, dataStride: Swift.Int);
    /**
     * Creates a geometry source whose vertex data resides in the specified Metal buffer, allowing modification through a Metal compute shader.
     * @paramLabel buffer
     * @paramLabel vertexFormat
     * @paramLabel semantic
     * @paramLabel vertexCount
     * @paramLabel dataOffset
     * @paramLabel dataStride
     */
    constructor(buffer: Metal.MTLBuffer, vertexFormat: Metal.MTLVertexFormat, semantic: SceneKit.SCNGeometrySource.Semantic, vertexCount: Swift.Int, dataOffset: Swift.Int, dataStride: Swift.Int);
    /**
     * The data for the geometry source.
     */
    data: Foundation.Data
    /**
     * The semantic value (or attribute) the geometry source describes for each vertex.
     */
    semantic: SceneKit.SCNGeometrySource.Semantic
    /**
     * The number of vectors in the data.
     */
    vectorCount: Swift.Int
    /**
     * A Boolean value that indicates whether vector components are floating-point values.
     */
    usesFloatComponents: Swift.Bool
    /**
     * The number of scalar components in each vector.
     */
    componentsPerVector: Swift.Int
    /**
     * The size, in bytes, of each vector component.
     */
    bytesPerComponent: Swift.Int
    /**
     * The offset, in bytes, from the beginning of the data to the first vector component to be used in the geometry source.
     */
    dataOffset: Swift.Int
    /**
     * The number of bytes from a vector to the next one in the data.
     */
    dataStride: Swift.Int
    /**
     * Creates a geometry source whose vertex data resides in the specified Metal buffer, allowing modification through a Metal compute shader.
     */
    constructor();
    /**
     * Creates a geometry source whose vertex data resides in the specified Metal buffer, allowing modification through a Metal compute shader.
     * @paramLabel vertices
     */
    constructor(vertices: SceneKit.SCNVector3[]);
    /**
     * Creates a geometry source whose vertex data resides in the specified Metal buffer, allowing modification through a Metal compute shader.
     * @paramLabel normals
     */
    constructor(normals: SceneKit.SCNVector3[]);
    /**
     * Creates a geometry source whose vertex data resides in the specified Metal buffer, allowing modification through a Metal compute shader.
     * @paramLabel textureCoordinates
     */
    constructor(textureCoordinates: CoreFoundation.CGPoint[]);
}