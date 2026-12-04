import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * The general interface for managing allocation of data buffers to be used in loading, processing, and rendering meshes.  
 */
export interface MDLMeshBufferAllocator<MDLMeshBufferAllocator> extends NSObjectProtocol{
    /**
     * Creates a zone for related memory allocations.
     * @paramLabel _
     */
    newZone<MDLMeshBufferAllocator>(param1: Swift.Int): ModelIO.MDLMeshBufferZone;
    /**
     * Creates a zone large enough to fit the specified group of allocation sizes.
     * @paramLabel withSize
     * @paramLabel andType
     */
    newZoneForBuffers<MDLMeshBufferAllocator>(withSize: Foundation.NSNumber[], andType: Foundation.NSNumber[]): ModelIO.MDLMeshBufferZone;
    /**
     * Creates a new buffer containing the specified data in the specified zone.
     * @paramLabel _
     * @paramLabel type
     */
    newBuffer<MDLMeshBufferAllocator>(param1: Swift.Int, type: ModelIO.MDLMeshBufferType): ModelIO.MDLMeshBuffer;
    /**
     * Creates a new buffer containing the specified data in the specified zone.
     * @paramLabel with
     * @paramLabel type
     */
    newBuffer<MDLMeshBufferAllocator>(_with: Foundation.Data, type: ModelIO.MDLMeshBufferType): ModelIO.MDLMeshBuffer;
    /**
     * Creates a new buffer containing the specified data in the specified zone.
     * @paramLabel from
     * @paramLabel length
     * @paramLabel type
     */
    newBuffer<MDLMeshBufferAllocator>(from: ModelIO.MDLMeshBufferZone, length: Swift.Int, type: ModelIO.MDLMeshBufferType): ModelIO.MDLMeshBuffer;
    /**
     * Creates a new buffer containing the specified data in the specified zone.
     * @paramLabel from
     * @paramLabel data
     * @paramLabel type
     */
    newBuffer<MDLMeshBufferAllocator>(from: ModelIO.MDLMeshBufferZone, data: Foundation.Data, type: ModelIO.MDLMeshBufferType): ModelIO.MDLMeshBuffer;
}