import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A description of the structure, format, and layout for vertex data buffers associated with a mesh.
 */
export class MDLVertexDescriptor extends ObjectiveC.NSObject{
    /**
     * Creates a new vertex descriptor by performing a deep copy of the specified vertex descriptor.
     * @paramLabel vertexDescriptor
     */
    constructor(vertexDescriptor: ModelIO.MDLVertexDescriptor);
    /**
     * Returns the vertex attribute with the specified name in the vertex descriptor.
     * @paramLabel _
     */
    attributeNamed(param1: Swift.String): ModelIO.MDLVertexAttribute;
    /**
     * Adds the specified vertex attribute to the vertex descriptor, replacing any existing attribute with the same name.
     * @paramLabel _
     */
    addOrReplaceAttribute(param1: ModelIO.MDLVertexAttribute): void;
    /**
     * @paramLabel _
     */
    removeAttributeNamed(param1: Swift.String): void;
    /**
     * The list of vertex attributes described by the vertex descriptor.
     */
    attributes: Foundation.NSMutableArray
    /**
     * The list of vertex buffer layouts described by the vertex descriptor.
     */
    layouts: Foundation.NSMutableArray
    /**
     * Resets a vertex descriptor to its default state.
     */
    reset(): void;
    /**
     * Sets the stride for each vertex layout to the minimum value to pack vertex data together in a single buffer.
     */
    setPackedStrides(): void;
    /**
     * Sets the offset for each vertex attribute to the minimum value to pack vertex data together in a single buffer.
     */
    setPackedOffsets(): void;
    /**
     * Creates a new vertex descriptor by performing a deep copy of the specified vertex descriptor.
     */
    constructor();
}