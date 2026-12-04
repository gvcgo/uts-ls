import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Options that determine how Metal prepares the pipeline.
 */
export class MTLPipelineOption{
    /**
     * Creates new, empty compilation options.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option that requests argument information for buffers, textures, and threadgroup memory.
     */
    static argumentInfo: Metal.MTLPipelineOption
    /**
     * An option that requests detailed buffer type information for buffer arguments.
     */
    static bufferTypeInfo: Metal.MTLPipelineOption
    /**
     * An option that specifies that Metal should create the pipeline state object only if the compiled shader is present inside the binary archive.
     */
    static failOnBinaryArchiveMiss: Metal.MTLPipelineOption
}