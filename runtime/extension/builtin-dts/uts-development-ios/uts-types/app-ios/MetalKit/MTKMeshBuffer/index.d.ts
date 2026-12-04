import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Metal from 'Metal';
import * as MetalKit from 'MetalKit';
import * as Swift from 'Swift';

/**
 * A buffer that backs the vertex data of a Model I/O mesh, suitable for use in a Metal app.
 */
export class MTKMeshBuffer extends ObjectiveC.NSObject{
    /**
     * The logical size of the Metal buffer, in bytes.
     */
    length: Swift.Int
    /**
     * The allocator object used to create this mesh buffer.
     */
    allocator: MetalKit.MTKMeshBufferAllocator
    /**
     * The Metal buffer backing all vertex and index data.
     */
    buffer: Metal.MTLBuffer
    /**
     * The byte offset of the data within the Metal buffer.
     */
    offset: Swift.Int
    /**
     * The type of data contained in the originating Model I/O buffer.
     */
    type: ModelIO.MDLMeshBufferType
    zone(): ModelIO.MDLMeshBufferZone;
}