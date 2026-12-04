import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object for encoding commands that build or refit acceleration structures.
 */
export interface MTLAccelerationStructureCommandEncoder<MTLAccelerationStructureCommandEncoder> extends MTLCommandEncoder, NSObjectProtocol{
    /**
     * Encodes a command to build a new acceleration structure.
     * @paramLabel accelerationStructure
     * @paramLabel descriptor
     * @paramLabel scratchBuffer
     * @paramLabel scratchBufferOffset
     */
    build<MTLAccelerationStructureCommandEncoder>(accelerationStructure: Metal.MTLAccelerationStructure, descriptor: Metal.MTLAccelerationStructureDescriptor, scratchBuffer: Metal.MTLBuffer, scratchBufferOffset: Swift.Int): void;
    /**
     * Updates an acceleration structure with new geometry or instance data.
     * @paramLabel sourceAccelerationStructure
     * @paramLabel descriptor
     * @paramLabel destinationAccelerationStructure
     * @paramLabel scratchBuffer
     * @paramLabel scratchBufferOffset
     */
    refit<MTLAccelerationStructureCommandEncoder>(sourceAccelerationStructure: Metal.MTLAccelerationStructure, descriptor: Metal.MTLAccelerationStructureDescriptor, destinationAccelerationStructure: Metal.MTLAccelerationStructure, scratchBuffer: Metal.MTLBuffer, scratchBufferOffset: Swift.Int): void;
    /**
     * Updates an acceleration structure with new geometry or instance data.
     * @paramLabel sourceAccelerationStructure
     * @paramLabel descriptor
     * @paramLabel destinationAccelerationStructure
     * @paramLabel scratchBuffer
     * @paramLabel scratchBufferOffset
     * @paramLabel options
     */
    refit<MTLAccelerationStructureCommandEncoder>(sourceAccelerationStructure: Metal.MTLAccelerationStructure, descriptor: Metal.MTLAccelerationStructureDescriptor, destinationAccelerationStructure: Metal.MTLAccelerationStructure, scratchBuffer: Metal.MTLBuffer, scratchBufferOffset: Swift.Int, options: Metal.MTLAccelerationStructureRefitOptions): void;
    /**
     * Encodes a command to copy the data from one acceleration structure to another.
     * @paramLabel sourceAccelerationStructure
     * @paramLabel destinationAccelerationStructure
     */
    copy<MTLAccelerationStructureCommandEncoder>(sourceAccelerationStructure: Metal.MTLAccelerationStructure, destinationAccelerationStructure: Metal.MTLAccelerationStructure): void;
    /**
     * Encodes a command to calculate the compacted size of an acceleration structure, taking into account the size of the output data.
     * @paramLabel accelerationStructure
     * @paramLabel buffer
     * @paramLabel offset
     */
    writeCompactedSize<MTLAccelerationStructureCommandEncoder>(accelerationStructure: Metal.MTLAccelerationStructure, buffer: Metal.MTLBuffer, offset: Swift.Int): void;
    /**
     * Encodes a command to calculate the compacted size of an acceleration structure, taking into account the size of the output data.
     * @paramLabel accelerationStructure
     * @paramLabel buffer
     * @paramLabel offset
     * @paramLabel sizeDataType
     */
    writeCompactedSize<MTLAccelerationStructureCommandEncoder>(accelerationStructure: Metal.MTLAccelerationStructure, buffer: Metal.MTLBuffer, offset: Swift.Int, sizeDataType: Metal.MTLDataType): void;
    /**
     * Encodes a command to compact an acceleration structure’s data and copy it into a different acceleration structure.
     * @paramLabel sourceAccelerationStructure
     * @paramLabel destinationAccelerationStructure
     */
    copyAndCompact<MTLAccelerationStructureCommandEncoder>(sourceAccelerationStructure: Metal.MTLAccelerationStructure, destinationAccelerationStructure: Metal.MTLAccelerationStructure): void;
    /**
     * Tells the GPU to update the fence after all commands encoded by the encoder have finished executing.
     * @paramLabel _
     */
    updateFence<MTLAccelerationStructureCommandEncoder>(param1: Metal.MTLFence): void;
    /**
     * Tells the GPU to wait until the fence is updated before executing any commands encoded by the command encoder.
     * @paramLabel _
     */
    waitForFence<MTLAccelerationStructureCommandEncoder>(param1: Metal.MTLFence): void;
    /**
     * Makes a resource available to the acceleration structure pass.
     * @paramLabel _
     * @paramLabel usage
     */
    useResource<MTLAccelerationStructureCommandEncoder>(param1: Metal.MTLResource, usage: Metal.MTLResourceUsage): void;
    /**
     * Makes the resources contained in the specified heap available to the acceleration structure pass.
     * @paramLabel _
     */
    useHeap<MTLAccelerationStructureCommandEncoder>(param1: Metal.MTLHeap): void;
    /**
     * Encodes a command to sample hardware counters at this point in the acceleration structure pass and store the samples into a counter sample buffer.
     * @paramLabel sampleBuffer
     * @paramLabel sampleIndex
     * @paramLabel barrier
     */
    sampleCounters<MTLAccelerationStructureCommandEncoder>(sampleBuffer: Metal.MTLCounterSampleBuffer, sampleIndex: Swift.Int, barrier: Swift.Bool): void;
    /**
     * Makes multiple resources available to the acceleration structure pass.
     * @paramLabel _
     * @paramLabel usage
     */
    useResources<MTLAccelerationStructureCommandEncoder>(param1: Metal.MTLResource[], usage: Metal.MTLResourceUsage): void;
    /**
     * Makes the resources contained in the specified heaps available to the acceleration structure pass.
     * @paramLabel _
     */
    useHeaps<MTLAccelerationStructureCommandEncoder>(param1: Metal.MTLHeap[]): void;
}