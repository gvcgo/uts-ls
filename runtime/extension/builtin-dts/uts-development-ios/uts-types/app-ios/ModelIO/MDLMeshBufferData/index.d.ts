import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A memory buffer that stores vertex or index data for a Model I/O mesh.
 */
export class MDLMeshBufferData extends ObjectiveC.NSObject{
    /**
     * Initializes a buffer of the specified length.
     * @paramLabel type
     * @paramLabel length
     */
    constructor(type: ModelIO.MDLMeshBufferType, length: Swift.Int);
    /**
     * Initializes a buffer of the specified length.
     * @paramLabel type
     * @paramLabel data
     */
    constructor(type: ModelIO.MDLMeshBufferType, data: Foundation.Data);
    /**
     * The underlying data storage for the mesh buffer. 
     */
    data: Foundation.Data
    /**
     * Initializes a buffer of the specified length.
     */
    constructor();
}