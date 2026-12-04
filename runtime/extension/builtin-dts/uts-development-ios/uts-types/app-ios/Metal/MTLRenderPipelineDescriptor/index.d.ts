import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An argument of options you pass to a device to get a render pipeline state object. 
 */
export class MTLRenderPipelineDescriptor extends ObjectiveC.NSObject{
    /**
     * A string that identifies the render pipeline descriptor.
     */
    label: Swift.String
    /**
     * The vertex function the pipeline calls to process vertices.
     */
    vertexFunction: Metal.MTLFunction
    /**
     * The fragment function the pipeline calls to process fragments.
     */
    fragmentFunction: Metal.MTLFunction
    /**
     * The organization of vertex data in an attribute’s argument table.
     */
    vertexDescriptor: Metal.MTLVertexDescriptor
    /**
     * The number of samples in each fragment.
     */
    sampleCount: Swift.Int
    /**
     * The number of samples in each fragment.
     */
    rasterSampleCount: Swift.Int
    /**
     * A Boolean value that indicates whether to read and use the alpha channel fragment output for color attachments to compute a sample coverage mask.
     */
    isAlphaToCoverageEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether to force alpha channel values for color attachments to the largest representable value.
     */
    isAlphaToOneEnabled: Swift.Bool
    /**
     * A Boolean value that determines whether the pipeline rasterizes primitives.
     */
    isRasterizationEnabled: Swift.Bool
    /**
     * The maximum vertex amplification count you can set when encoding render commands.
     */
    maxVertexAmplificationCount: Swift.Int
    /**
     * An array of attachments that store color data.
     */
    colorAttachments: Metal.MTLRenderPipelineColorAttachmentDescriptorArray
    /**
     * The pixel format of the attachment that stores depth data.
     */
    depthAttachmentPixelFormat: Metal.MTLPixelFormat
    /**
     * The pixel format of the attachment that stores stencil data.
     */
    stencilAttachmentPixelFormat: Metal.MTLPixelFormat
    /**
     * The type of primitive topology the pipeline renders.
     */
    inputPrimitiveTopology: Metal.MTLPrimitiveTopologyClass
    /**
     * The partitioning mode that the tessellator uses to derive the number and spacing of segments for subdividing a corresponding edge.
     */
    tessellationPartitionMode: Metal.MTLTessellationPartitionMode
    /**
     * The maximum tessellation factor that the tessellator uses when tessellating patches.
     */
    maxTessellationFactor: Swift.Int
    /**
     * A Boolean value that determines whether the pipeline scales the tessellation factor.
     */
    isTessellationFactorScaleEnabled: Swift.Bool
    /**
     * The format of the tessellation factors in the tessellation factor buffer.
     */
    tessellationFactorFormat: Metal.MTLTessellationFactorFormat
    /**
     * The size of the control point indices in a control point index buffer.
     */
    tessellationControlPointIndexType: Metal.MTLTessellationControlPointIndexType
    /**
     * The step function for determining the tessellation factors for a patch from the tessellation factor buffer.
     */
    tessellationFactorStepFunction: Metal.MTLTessellationFactorStepFunction
    /**
     * The winding order of triangles from the tessellator.
     */
    tessellationOutputWindingOrder: Metal.MTLWinding
    /**
     * An array that contains the buffer mutability options for a render pipeline's vertex function.
     */
    vertexBuffers: Metal.MTLPipelineBufferDescriptorArray
    /**
     * An array that contains the buffer mutability options for a render pipeline's fragment function.
     */
    fragmentBuffers: Metal.MTLPipelineBufferDescriptorArray
    /**
     * A Boolean value that determines whether you can encode commands into an indirect command buffer using the render pipeline.
     */
    supportIndirectCommandBuffers: Swift.Bool
    /**
     * An array of binary archives to search for precompiled versions of the shader.
     */
    binaryArchives: Metal.MTLBinaryArchive[]
    vertexPreloadedLibraries: Metal.MTLDynamicLibrary[]
    fragmentPreloadedLibraries: Metal.MTLDynamicLibrary[]
    /**
     * Functions that you can specify as function arguments for the vertex shader when encoding commands that use the pipeline.
     */
    vertexLinkedFunctions: Metal.MTLLinkedFunctions
    /**
     * Functions that you can specify as function arguments for the fragment shader when encoding commands that use the pipeline.
     */
    fragmentLinkedFunctions: Metal.MTLLinkedFunctions
    /**
     * A Boolean value that indicates whether you can use the pipeline to create new pipelines by adding binary functions to the vertex shader’s callable functions list.
     */
    supportAddingVertexBinaryFunctions: Swift.Bool
    /**
     * A Boolean value that indicates whether you can use the pipeline to create new pipelines by adding binary functions to the fragment shader’s callable functions list.
     */
    supportAddingFragmentBinaryFunctions: Swift.Bool
    /**
     * The maximum function call depth from the top-most vertex shader function.
     */
    maxVertexCallStackDepth: Swift.Int
    /**
     * The maximum function call depth from the top-most fragment shader function.
     */
    maxFragmentCallStackDepth: Swift.Int
    /**
     * Specifies the default rendering pipeline state values for the descriptor.
     */
    reset(): void;
    constructor();
}