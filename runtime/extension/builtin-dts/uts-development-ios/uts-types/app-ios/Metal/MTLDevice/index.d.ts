import * as Dispatch from 'Dispatch';
import * as Foundation from 'Foundation';
import * as IOSurface from 'IOSurface';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * The main Metal interface to a GPU that apps use to draw graphics and run computations in parallel.
 */
export interface MTLDevice<MTLDevice> extends NSObjectProtocol{
    /**
     * The full name of the GPU device.
     */
    name: Swift.String
    /**
     * The GPU device’s registry identifier.
     */
    registryID: Swift.UInt64
    /**
     * The maximum number of threads along each dimension of a threadgroup.
     */
    maxThreadsPerThreadgroup: Metal.MTLSize
    /**
     * A Boolean value that indicates whether the GPU shares all of its memory with the CPU.
     */
    hasUnifiedMemory: Swift.Bool
    /**
     * The GPU device’s texture support tier.
     */
    readWriteTextureSupport: Metal.MTLReadWriteTextureTier
    /**
     * Returns the GPU device’s support tier for argument buffers.
     */
    argumentBuffersSupport: Metal.MTLArgumentBuffersTier
    /**
     * A Boolean value that indicates whether the GPU supports raster order groups.
     */
    areRasterOrderGroupsSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether the GPU can filter a texture with a 32-bit floating-point format.
     */
    supports32BitFloatFiltering: Swift.Bool
    /**
     * A Boolean value that indicates whether the GPU can allocate 32-bit integer texture formats and resolve to 32-bit floating-point texture formats.
     */
    supports32BitMSAA: Swift.Bool
    /**
     * A Boolean value that indicates whether you can query the texture level of detail from within a shader.
     */
    supportsQueryTextureLOD: Swift.Bool
    /**
     * A Boolean value that indicates whether the GPU can compute multiple interpolations of a fragment function’s input.
     */
    supportsPullModelInterpolation: Swift.Bool
    /**
     * A Boolean value that indicates whether the GPU supports barycentric coordinates.
     */
    areBarycentricCoordsSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether the GPU supports barycentric coordinates.
     */
    supportsShaderBarycentricCoordinates: Swift.Bool
    /**
     * The total amount of memory, in bytes, the GPU device is using for all of its resources.
     */
    currentAllocatedSize: Swift.Int
    /**
     * Creates a queue you use to submit rendering and computation commands to a GPU that has a fixed number of uncompleted command buffers.
     */
    makeCommandQueue<MTLDevice>(): Metal.MTLCommandQueue;
    /**
     * Creates a queue you use to submit rendering and computation commands to a GPU that has a fixed number of uncompleted command buffers.
     * @paramLabel maxCommandBufferCount
     */
    makeCommandQueue<MTLDevice>(maxCommandBufferCount: Swift.Int): Metal.MTLCommandQueue;
    /**
     * Returns the size and alignment, in bytes, of a texture if you create it from a heap.
     * @paramLabel descriptor
     */
    heapTextureSizeAndAlign<MTLDevice>(descriptor: Metal.MTLTextureDescriptor): Metal.MTLSizeAndAlign;
    /**
     * Returns the size and alignment, in bytes, of a buffer if you create it from a heap.
     * @paramLabel length
     * @paramLabel options
     */
    heapBufferSizeAndAlign<MTLDevice>(length: Swift.Int, options: Metal.MTLResourceOptions): Metal.MTLSizeAndAlign;
    /**
     * Creates a new GPU heap instance.
     * @paramLabel descriptor
     */
    makeHeap<MTLDevice>(descriptor: Metal.MTLHeapDescriptor): Metal.MTLHeap;
    /**
     * Creates a buffer that wraps an existing contiguous memory allocation.
     * @paramLabel length
     * @paramLabel options
     */
    makeBuffer<MTLDevice>(length: Swift.Int, options: Metal.MTLResourceOptions): Metal.MTLBuffer;
    /**
     * Creates a buffer that wraps an existing contiguous memory allocation.
     * @paramLabel bytes
     * @paramLabel length
     * @paramLabel options
     */
    makeBuffer<MTLDevice>(bytes: Swift.UnsafeRawPointer, length: Swift.Int, options: Metal.MTLResourceOptions): Metal.MTLBuffer;
    /**
     * Creates a buffer that wraps an existing contiguous memory allocation.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel options
     * @paramLabel deallocator
     */
    makeBuffer<MTLDevice>(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, options: Metal.MTLResourceOptions, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void): Metal.MTLBuffer;
    /**
     * Creates a depth-stencil state instance.
     * @paramLabel descriptor
     */
    makeDepthStencilState<MTLDevice>(descriptor: Metal.MTLDepthStencilDescriptor): Metal.MTLDepthStencilState;
    /**
     * Creates a texture instance that uses I/O surface to store its underlying data.
     * @paramLabel descriptor
     */
    makeTexture<MTLDevice>(descriptor: Metal.MTLTextureDescriptor): Metal.MTLTexture;
    /**
     * Creates a texture instance that uses I/O surface to store its underlying data.
     * @paramLabel descriptor
     * @paramLabel iosurface
     * @paramLabel plane
     */
    makeTexture<MTLDevice>(descriptor: Metal.MTLTextureDescriptor, iosurface: IOSurface.IOSurfaceRef, plane: Swift.Int): Metal.MTLTexture;
    /**
     * Creates a texture that references a shared texture.
     * @paramLabel descriptor
     */
    makeSharedTexture<MTLDevice>(descriptor: Metal.MTLTextureDescriptor): Metal.MTLTexture;
    /**
     * Creates a texture that references a shared texture.
     * @paramLabel handle
     */
    makeSharedTexture<MTLDevice>(handle: Metal.MTLSharedTextureHandle): Metal.MTLTexture;
    /**
     * Creates a sampler state instance.
     * @paramLabel descriptor
     */
    makeSamplerState<MTLDevice>(descriptor: Metal.MTLSamplerDescriptor): Metal.MTLSamplerState;
    /**
     * Creates a Metal library instance that contains the functions in a bundle’s default Metal library.
     */
    makeDefaultLibrary<MTLDevice>(): Metal.MTLLibrary;
    /**
     * Creates a Metal library instance that contains the functions in a bundle’s default Metal library.
     * @paramLabel bundle
     */
    makeDefaultLibrary<MTLDevice>(bundle: Foundation.Bundle): Metal.MTLLibrary;
    /**
     * Creates a Metal library instance that contains the functions in the Metal library file at a file path.
     * @paramLabel filepath
     */
    makeLibrary<MTLDevice>(filepath: Swift.String): Metal.MTLLibrary;
    /**
     * Creates a Metal library instance that contains the functions in the Metal library file at a file path.
     * @paramLabel URL
     */
    makeLibrary<MTLDevice>(URL: Foundation.URL): Metal.MTLLibrary;
    /**
     * Creates a Metal library instance that contains the functions in the Metal library file at a file path.
     * @paramLabel data
     */
    makeLibrary<MTLDevice>(data: Dispatch.__DispatchData): Metal.MTLLibrary;
    /**
     * Creates a Metal library instance that contains the functions in the Metal library file at a file path.
     * @paramLabel source
     * @paramLabel options
     */
    makeLibrary<MTLDevice>(source: Swift.String, options: Metal.MTLCompileOptions): Metal.MTLLibrary;
    /**
     * Creates a Metal library instance that contains the functions in the Metal library file at a file path.
     * @paramLabel source
     * @paramLabel options
     * @paramLabel completionHandler
     */
    makeLibrary<MTLDevice>(source: Swift.String, options: Metal.MTLCompileOptions, completionHandler: (param0: [Metal.MTLLibrary, Error])=> void): void;
    /**
     * Creates a Metal library instance that contains the functions in the Metal library file at a file path.
     * @paramLabel source
     * @paramLabel options
     */
    makeLibrary<MTLDevice>(source: Swift.String, options: Metal.MTLCompileOptions): Metal.MTLLibrary;
    /**
     * Creates a Metal library instance that contains the functions in the Metal library file at a file path.
     * @paramLabel stitchedDescriptor
     */
    makeLibrary<MTLDevice>(stitchedDescriptor: Metal.MTLStitchedLibraryDescriptor): Metal.MTLLibrary;
    /**
     * Creates a Metal library instance that contains the functions in the Metal library file at a file path.
     * @paramLabel stitchedDescriptor
     * @paramLabel completionHandler
     */
    makeLibrary<MTLDevice>(stitchedDescriptor: Metal.MTLStitchedLibraryDescriptor, completionHandler: (param0: [Metal.MTLLibrary, Error])=> void): void;
    /**
     * Creates a Metal library instance that contains the functions in the Metal library file at a file path.
     * @paramLabel stitchedDescriptor
     */
    makeLibrary<MTLDevice>(stitchedDescriptor: Metal.MTLStitchedLibraryDescriptor): Metal.MTLLibrary;
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel descriptor
     */
    makeRenderPipelineState<MTLDevice>(descriptor: Metal.MTLRenderPipelineDescriptor): Metal.MTLRenderPipelineState;
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel descriptor
     * @paramLabel options
     * @paramLabel reflection
     */
    makeRenderPipelineState<MTLDevice>(descriptor: Metal.MTLRenderPipelineDescriptor, options: Metal.MTLPipelineOption, reflection: Swift.AutoreleasingUnsafeMutablePointer): Metal.MTLRenderPipelineState;
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel descriptor
     * @paramLabel completionHandler
     */
    makeRenderPipelineState<MTLDevice>(descriptor: Metal.MTLRenderPipelineDescriptor, completionHandler: (param0: [Metal.MTLRenderPipelineState, Error])=> void): void;
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel descriptor
     */
    makeRenderPipelineState<MTLDevice>(descriptor: Metal.MTLRenderPipelineDescriptor): Metal.MTLRenderPipelineState;
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel descriptor
     * @paramLabel options
     * @paramLabel completionHandler
     */
    makeRenderPipelineState<MTLDevice>(descriptor: Metal.MTLRenderPipelineDescriptor, options: Metal.MTLPipelineOption, completionHandler: (param0: [Metal.MTLRenderPipelineState, Metal.MTLRenderPipelineReflection, Error])=> void): void;
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel descriptor
     * @paramLabel options
     */
    makeRenderPipelineState<MTLDevice>(descriptor: Metal.MTLRenderPipelineDescriptor, options: Metal.MTLPipelineOption): [Metal.MTLRenderPipelineState, Metal.MTLRenderPipelineReflection];
    /**
     * Asynchronously creates a compute pipeline state and reflection with a function instance.
     * @paramLabel function
     */
    makeComputePipelineState<MTLDevice>(_function: Metal.MTLFunction): Metal.MTLComputePipelineState;
    /**
     * Asynchronously creates a compute pipeline state and reflection with a function instance.
     * @paramLabel function
     * @paramLabel options
     * @paramLabel reflection
     */
    makeComputePipelineState<MTLDevice>(_function: Metal.MTLFunction, options: Metal.MTLPipelineOption, reflection: Swift.AutoreleasingUnsafeMutablePointer): Metal.MTLComputePipelineState;
    /**
     * Asynchronously creates a compute pipeline state and reflection with a function instance.
     * @paramLabel function
     * @paramLabel completionHandler
     */
    makeComputePipelineState<MTLDevice>(_function: Metal.MTLFunction, completionHandler: (param0: [Metal.MTLComputePipelineState, Error])=> void): void;
    /**
     * Asynchronously creates a compute pipeline state and reflection with a function instance.
     * @paramLabel function
     */
    makeComputePipelineState<MTLDevice>(_function: Metal.MTLFunction): Metal.MTLComputePipelineState;
    /**
     * Asynchronously creates a compute pipeline state and reflection with a function instance.
     * @paramLabel function
     * @paramLabel options
     * @paramLabel completionHandler
     */
    makeComputePipelineState<MTLDevice>(_function: Metal.MTLFunction, options: Metal.MTLPipelineOption, completionHandler: (param0: [Metal.MTLComputePipelineState, Metal.MTLComputePipelineReflection, Error])=> void): void;
    /**
     * Asynchronously creates a compute pipeline state and reflection with a function instance.
     * @paramLabel function
     * @paramLabel options
     */
    makeComputePipelineState<MTLDevice>(_function: Metal.MTLFunction, options: Metal.MTLPipelineOption): [Metal.MTLComputePipelineState, Metal.MTLComputePipelineReflection];
    /**
     * Asynchronously creates a compute pipeline state and reflection with a function instance.
     * @paramLabel descriptor
     * @paramLabel options
     * @paramLabel reflection
     */
    makeComputePipelineState<MTLDevice>(descriptor: Metal.MTLComputePipelineDescriptor, options: Metal.MTLPipelineOption, reflection: Swift.AutoreleasingUnsafeMutablePointer): Metal.MTLComputePipelineState;
    /**
     * Asynchronously creates a compute pipeline state and reflection with a function instance.
     * @paramLabel descriptor
     * @paramLabel options
     * @paramLabel completionHandler
     */
    makeComputePipelineState<MTLDevice>(descriptor: Metal.MTLComputePipelineDescriptor, options: Metal.MTLPipelineOption, completionHandler: (param0: [Metal.MTLComputePipelineState, Metal.MTLComputePipelineReflection, Error])=> void): void;
    /**
     * Asynchronously creates a compute pipeline state and reflection with a function instance.
     * @paramLabel descriptor
     * @paramLabel options
     */
    makeComputePipelineState<MTLDevice>(descriptor: Metal.MTLComputePipelineDescriptor, options: Metal.MTLPipelineOption): [Metal.MTLComputePipelineState, Metal.MTLComputePipelineReflection];
    /**
     * Creates a new memory fence instance.
     */
    makeFence<MTLDevice>(): Metal.MTLFence;
    /**
     * Returns a Boolean value that indicates whether the GPU device supports a specific feature set.
     * @paramLabel _
     */
    supportsFeatureSet<MTLDevice>(param1: Metal.MTLFeatureSet): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the GPU device supports the feature set of a specific GPU family.
     * @paramLabel _
     */
    supportsFamily<MTLDevice>(param1: Metal.MTLGPUFamily): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the GPU can sample a texture with a specific number of sample points.
     * @paramLabel _
     */
    supportsTextureSampleCount<MTLDevice>(param1: Swift.Int): Swift.Bool;
    /**
     * Returns the minimum alignment the GPU device requires to create a linear texture from a buffer.
     * @paramLabel for
     */
    minimumLinearTextureAlignment<MTLDevice>(_for: Metal.MTLPixelFormat): Swift.Int;
    /**
     * Returns the minimum alignment the GPU device requires to create a texture buffer from a buffer.
     * @paramLabel for
     */
    minimumTextureBufferAlignment<MTLDevice>(_for: Metal.MTLPixelFormat): Swift.Int;
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel tileDescriptor
     * @paramLabel options
     * @paramLabel reflection
     */
    makeRenderPipelineState<MTLDevice>(tileDescriptor: Metal.MTLTileRenderPipelineDescriptor, options: Metal.MTLPipelineOption, reflection: Swift.AutoreleasingUnsafeMutablePointer): Metal.MTLRenderPipelineState;
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel tileDescriptor
     * @paramLabel options
     * @paramLabel completionHandler
     */
    makeRenderPipelineState<MTLDevice>(tileDescriptor: Metal.MTLTileRenderPipelineDescriptor, options: Metal.MTLPipelineOption, completionHandler: (param0: [Metal.MTLRenderPipelineState, Metal.MTLRenderPipelineReflection, Error])=> void): void;
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel tileDescriptor
     * @paramLabel options
     */
    makeRenderPipelineState<MTLDevice>(tileDescriptor: Metal.MTLTileRenderPipelineDescriptor, options: Metal.MTLPipelineOption): [Metal.MTLRenderPipelineState, Metal.MTLRenderPipelineReflection];
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel descriptor
     * @paramLabel options
     * @paramLabel completionHandler
     */
    makeRenderPipelineState<MTLDevice>(descriptor: Metal.MTLMeshRenderPipelineDescriptor, options: Metal.MTLPipelineOption, completionHandler: (param0: [Metal.MTLRenderPipelineState, Metal.MTLRenderPipelineReflection, Error])=> void): void;
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel descriptor
     * @paramLabel options
     */
    makeRenderPipelineState<MTLDevice>(descriptor: Metal.MTLMeshRenderPipelineDescriptor, options: Metal.MTLPipelineOption): [Metal.MTLRenderPipelineState, Metal.MTLRenderPipelineReflection];
    /**
     * The maximum threadgroup memory available to a compute kernel, in bytes.
     */
    maxThreadgroupMemoryLength: Swift.Int
    /**
     * The maximum number of unique argument buffer samplers per app.
     */
    maxArgumentBufferSamplerCount: Swift.Int
    /**
     * A Boolean value that indicates whether the GPU supports programmable sample positions.
     */
    areProgrammableSamplePositionsSupported: Swift.Bool
    /**
     * Creates a new argument encoder for a buffer binding.
     * @paramLabel arguments
     */
    makeArgumentEncoder<MTLDevice>(arguments: Metal.MTLArgumentDescriptor[]): Metal.MTLArgumentEncoder;
    /**
     * Returns a Boolean value that indicates whether the GPU can create a rasterization rate map with a specific number of layers.
     * @paramLabel layerCount
     */
    supportsRasterizationRateMap<MTLDevice>(layerCount: Swift.Int): Swift.Bool;
    /**
     * Creates a rasterization rate map instance.
     * @paramLabel descriptor
     */
    makeRasterizationRateMap<MTLDevice>(descriptor: Metal.MTLRasterizationRateMapDescriptor): Metal.MTLRasterizationRateMap;
    /**
     * Creates an indirect command buffer instance.
     * @paramLabel descriptor
     * @paramLabel maxCommandCount
     * @paramLabel options
     */
    makeIndirectCommandBuffer<MTLDevice>(descriptor: Metal.MTLIndirectCommandBufferDescriptor, maxCommandCount: Swift.Int, options: Metal.MTLResourceOptions): Metal.MTLIndirectCommandBuffer;
    /**
     * Creates a new event instance that you can use to synchronize commands and resources within the same GPU device.
     */
    makeEvent<MTLDevice>(): Metal.MTLEvent;
    /**
     * Recreates a shared event from a handle.
     */
    makeSharedEvent<MTLDevice>(): Metal.MTLSharedEvent;
    /**
     * Recreates a shared event from a handle.
     * @paramLabel handle
     */
    makeSharedEvent<MTLDevice>(handle: Metal.MTLSharedEventHandle): Metal.MTLSharedEvent;
    /**
     * Creates an input/output file handle instance that represents a compressed file at a URL.
     * @paramLabel url
     */
    makeIOHandle<MTLDevice>(url: Foundation.URL): Metal.MTLIOFileHandle;
    /**
     * Creates an input/output command queue you use to submit commands that load assets from the file system into GPU resources or system memory.
     * @paramLabel descriptor
     */
    makeIOCommandQueue<MTLDevice>(descriptor: Metal.MTLIOCommandQueueDescriptor): Metal.MTLIOCommandQueue;
    /**
     * Creates an input/output file handle instance that represents a compressed file at a URL.
     * @paramLabel url
     * @paramLabel compressionMethod
     */
    makeIOHandle<MTLDevice>(url: Foundation.URL, compressionMethod: Metal.MTLIOCompressionMethod): Metal.MTLIOFileHandle;
    /**
     * Returns the dimensions of a sparse tile for a texture.
     * @paramLabel with
     * @paramLabel pixelFormat
     * @paramLabel sampleCount
     */
    sparseTileSize<MTLDevice>(_with: Metal.MTLTextureType, pixelFormat: Metal.MTLPixelFormat, sampleCount: Swift.Int): Metal.MTLSize;
    /**
     * Returns the size, in bytes, of a sparse tile the GPU device creates using a default page size.
     */
    sparseTileSizeInBytes: Swift.Int
    /**
     * Converts a list of sparse pixel regions to tile regions.
     * @paramLabel _
     * @paramLabel toTileRegions
     * @paramLabel withTileSize
     * @paramLabel alignmentMode
     * @paramLabel numRegions
     */
    convertSparsePixelRegions<MTLDevice>(param1: Swift.UnsafePointer<Metal.MTLRegion>, toTileRegions: Swift.UnsafeMutablePointer<Metal.MTLRegion>, withTileSize: Metal.MTLSize, alignmentMode: Metal.MTLSparseTextureRegionAlignmentMode, numRegions: Swift.Int): void;
    /**
     * Converts a list of sparse tile regions to pixel regions.
     * @paramLabel _
     * @paramLabel toPixelRegions
     * @paramLabel withTileSize
     * @paramLabel numRegions
     */
    convertSparseTileRegions<MTLDevice>(param1: Swift.UnsafePointer<Metal.MTLRegion>, toPixelRegions: Swift.UnsafeMutablePointer<Metal.MTLRegion>, withTileSize: Metal.MTLSize, numRegions: Swift.Int): void;
    /**
     * Returns the size, in bytes, of a sparse tile the GPU device creates with a specific page size.
     * @paramLabel sparsePageSize
     */
    sparseTileSizeInBytes<MTLDevice>(sparsePageSize: Metal.MTLSparsePageSize): Swift.Int;
    /**
     * Returns the dimensions of a sparse tile for a texture.
     * @paramLabel textureType
     * @paramLabel pixelFormat
     * @paramLabel sampleCount
     * @paramLabel sparsePageSize
     */
    sparseTileSize<MTLDevice>(textureType: Metal.MTLTextureType, pixelFormat: Metal.MTLPixelFormat, sampleCount: Swift.Int, sparsePageSize: Metal.MTLSparsePageSize): Metal.MTLSize;
    /**
     * The largest amount of memory, in bytes, that a GPU device can allocate to a buffer instance.
     */
    maxBufferLength: Swift.Int
    /**
     * The counter sets supported by the device object.
     */
    counterSets: Metal.MTLCounterSet[]
    /**
     * Creates a counter sample buffer.
     * @paramLabel descriptor
     */
    makeCounterSampleBuffer<MTLDevice>(descriptor: Metal.MTLCounterSampleBufferDescriptor): Metal.MTLCounterSampleBuffer;
    /**
     * Creates a new argument encoder for a buffer binding.
     * @paramLabel bufferBinding
     */
    makeArgumentEncoder<MTLDevice>(bufferBinding: Metal.MTLBufferBinding): Metal.MTLArgumentEncoder;
    /**
     * Returns a Boolean value that indicates whether you can read GPU counters at the specified command boundary.
     * @paramLabel _
     */
    supportsCounterSampling<MTLDevice>(param1: Metal.MTLCounterSamplingPoint): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the GPU supports an amplification factor.
     * @paramLabel _
     */
    supportsVertexAmplificationCount<MTLDevice>(param1: Swift.Int): Swift.Bool;
    /**
     * A Boolean value that indicates whether the GPU device can create and use dynamic libraries in compute pipelines.
     */
    supportsDynamicLibraries: Swift.Bool
    /**
     * A Boolean value that indicates whether the GPU device can create and use dynamic libraries in render pipelines.
     */
    supportsRenderDynamicLibraries: Swift.Bool
    /**
     * Creates a Metal dynamic library instance that contains the functions in the Metal library file at a URL.
     * @paramLabel library
     */
    makeDynamicLibrary<MTLDevice>(library: Metal.MTLLibrary): Metal.MTLDynamicLibrary;
    /**
     * Creates a Metal dynamic library instance that contains the functions in the Metal library file at a URL.
     * @paramLabel url
     */
    makeDynamicLibrary<MTLDevice>(url: Foundation.URL): Metal.MTLDynamicLibrary;
    /**
     * Creates a Metal binary archive instance.
     * @paramLabel descriptor
     */
    makeBinaryArchive<MTLDevice>(descriptor: Metal.MTLBinaryArchiveDescriptor): Metal.MTLBinaryArchive;
    /**
     * A Boolean value that indicates whether the GPU device supports ray tracing.
     */
    supportsRaytracing: Swift.Bool
    /**
     * Returns the buffer sizes the GPU device needs to build, refit, and store an acceleration structure.
     * @paramLabel descriptor
     */
    accelerationStructureSizes<MTLDevice>(descriptor: Metal.MTLAccelerationStructureDescriptor): Metal.MTLAccelerationStructureSizes;
    /**
     * Creates a new acceleration structure with a specific size.
     * @paramLabel size
     */
    makeAccelerationStructure<MTLDevice>(size: Swift.Int): Metal.MTLAccelerationStructure;
    /**
     * Creates a new acceleration structure with a specific size.
     * @paramLabel descriptor
     */
    makeAccelerationStructure<MTLDevice>(descriptor: Metal.MTLAccelerationStructureDescriptor): Metal.MTLAccelerationStructure;
    /**
     * Returns the size and alignment, in bytes, of an acceleration structure if you create it from a heap with a descriptor.
     * @paramLabel size
     */
    heapAccelerationStructureSizeAndAlign<MTLDevice>(size: Swift.Int): Metal.MTLSizeAndAlign;
    /**
     * Returns the size and alignment, in bytes, of an acceleration structure if you create it from a heap with a descriptor.
     * @paramLabel descriptor
     */
    heapAccelerationStructureSizeAndAlign<MTLDevice>(descriptor: Metal.MTLAccelerationStructureDescriptor): Metal.MTLSizeAndAlign;
    /**
     * A Boolean value that indicates whether the GPU device supports pointers to compute kernel functions.
     */
    supportsFunctionPointers: Swift.Bool
    /**
     * A Boolean value that indicates whether the GPU device supports pointers to render functions.
     */
    supportsFunctionPointersFromRender: Swift.Bool
    /**
     * A Boolean value that indicates whether you can call ray-tracing functions from a vertex or fragment shader.
     */
    supportsRaytracingFromRender: Swift.Bool
    /**
     * A Boolean value that indicates whether the GPU device supports motion blur for ray tracing.
     */
    supportsPrimitiveMotionBlur: Swift.Bool
    /**
     * Returns the default sample locations based on the number of samples.
     * @paramLabel sampleCount
     */
    getDefaultSamplePositions<MTLDevice>(sampleCount: Swift.Int): Metal.MTLSamplePosition[];
    /**
     * Samples the CPU and GPU timestamps.
     */
    sampleTimestamps<MTLDevice>(): [Swift.UInt64, Swift.UInt64];
    /**
     * Creates a Metal library instance that contains the functions in the Metal library file at a file path.
     * @paramLabel data
     */
    makeLibrary<MTLDevice>(data: Dispatch.DispatchData): Metal.MTLLibrary;
    /**
     * Asynchronously creates a compute pipeline state and reflection with a function instance.
     * @paramLabel descriptor
     * @paramLabel options
     */
    makeComputePipelineState<MTLDevice>(descriptor: Metal.MTLComputePipelineDescriptor, options: Metal.MTLPipelineOption): [Metal.MTLComputePipelineState, Metal.MTLComputePipelineReflection];
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel descriptor
     * @paramLabel options
     */
    makeRenderPipelineState<MTLDevice>(descriptor: Metal.MTLRenderPipelineDescriptor, options: Metal.MTLPipelineOption): [Metal.MTLRenderPipelineState, Metal.MTLRenderPipelineReflection];
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel tileDescriptor
     * @paramLabel options
     */
    makeRenderPipelineState<MTLDevice>(tileDescriptor: Metal.MTLTileRenderPipelineDescriptor, options: Metal.MTLPipelineOption): [Metal.MTLRenderPipelineState, Metal.MTLRenderPipelineReflection];
    /**
     * Asynchronously creates a tile shader’s render pipeline state and reflection information.
     * @paramLabel descriptor
     * @paramLabel options
     */
    makeRenderPipelineState<MTLDevice>(descriptor: Metal.MTLMeshRenderPipelineDescriptor, options: Metal.MTLPipelineOption): [Metal.MTLRenderPipelineState, Metal.MTLRenderPipelineReflection];
}