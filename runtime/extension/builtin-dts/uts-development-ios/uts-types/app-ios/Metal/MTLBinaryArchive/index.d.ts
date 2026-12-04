import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A container for pipeline state descriptors and their associated compiled shader code.
 */
export interface MTLBinaryArchive<MTLBinaryArchive> extends NSObjectProtocol{
    /**
     * A string that identifies the library.
     */
    label: Swift.String
    /**
     * The Metal device object that created the binary archive.
     */
    device: Metal.MTLDevice
    /**
     * Adds a description of a compute pipeline to the archive.
     * @paramLabel descriptor
     */
    addComputePipelineFunctions<MTLBinaryArchive>(descriptor: Metal.MTLComputePipelineDescriptor): void;
    /**
     * Adds a description of a render pipeline to the archive.
     * @paramLabel descriptor
     */
    addRenderPipelineFunctions<MTLBinaryArchive>(descriptor: Metal.MTLRenderPipelineDescriptor): void;
    /**
     * Adds a description of a tile renderer pipeline to the archive.
     * @paramLabel descriptor
     */
    addTileRenderPipelineFunctions<MTLBinaryArchive>(descriptor: Metal.MTLTileRenderPipelineDescriptor): void;
    /**
     * Writes the contents of the archive to a file.
     * @paramLabel to
     */
    serialize<MTLBinaryArchive>(to: Foundation.URL): void;
    /**
     * Adds a description of a function to the archive. 
     * @paramLabel descriptor
     * @paramLabel library
     */
    addFunction<MTLBinaryArchive>(descriptor: Metal.MTLFunctionDescriptor, library: Metal.MTLLibrary): void;
}