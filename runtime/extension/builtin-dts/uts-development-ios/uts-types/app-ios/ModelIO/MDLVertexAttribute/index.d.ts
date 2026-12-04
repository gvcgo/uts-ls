import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A description of the format of per-vertex data for a single vertex attribute in a mesh object.
 */
export class MDLVertexAttribute extends ObjectiveC.NSObject{
    /**
     * Initializes a vertex attribute object with the specified property values.
     * @paramLabel name
     * @paramLabel format
     * @paramLabel offset
     * @paramLabel bufferIndex
     */
    constructor(name: Swift.String, format: ModelIO.MDLVertexFormat, offset: Swift.Int, bufferIndex: Swift.Int);
    /**
     * An identifier for the semantic use of the vertex attribute.
     */
    name: Swift.String
    /**
     * The format of per-vertex data for the attribute.
     */
    format: ModelIO.MDLVertexFormat
    /**
     * The offset, in bytes, of vertex data for the attribute in a vertex buffer, relative to the start of data for each vertex.
     */
    offset: Swift.Int
    /**
     * The index of the vertex buffer containing data for this attribute in a mesh’s 
 array.
     */
    bufferIndex: Swift.Int
    time: Swift.Double
    /**
     * The default value for vertex data for this attribute.
     */
    initializationValue: Swift.SIMD4<Swift.Float>
    /**
     * Initializes a vertex attribute object with the specified property values.
     */
    constructor();
}