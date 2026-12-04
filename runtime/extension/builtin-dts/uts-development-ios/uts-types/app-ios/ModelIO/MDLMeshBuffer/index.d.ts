import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The general interface for managing storage of vertex and index data used in loading, processing, and rendering meshes.  
 */
export interface MDLMeshBuffer<MDLMeshBuffer> extends NSCopying, NSObjectProtocol{
    /**
     * Writes the specified data into the buffer.
     * @paramLabel _
     * @paramLabel offset
     */
    fill<MDLMeshBuffer>(param1: Foundation.Data, offset: Swift.Int): void;
    /**
     * Provides direct, read-only access to the buffer’s contents.
     */
    map<MDLMeshBuffer>(): ModelIO.MDLMeshBufferMap;
    /**
     * The data size of the buffer, in bytes.
     */
    length: Swift.Int
    /**
     * The allocator object that created the buffer.
     */
    allocator: ModelIO.MDLMeshBufferAllocator
    /**
     * The memory pool from which the buffer was created.
     */
    zone: ModelIO.MDLMeshBufferZone
    /**
     * The type of data contained in a buffer.
     */
    type: ModelIO.MDLMeshBufferType
}