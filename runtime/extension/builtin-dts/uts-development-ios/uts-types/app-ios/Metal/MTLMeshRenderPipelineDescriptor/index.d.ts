import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

export class MTLMeshRenderPipelineDescriptor extends ObjectiveC.NSObject{
    label: Swift.String
    objectFunction: Metal.MTLFunction
    meshFunction: Metal.MTLFunction
    fragmentFunction: Metal.MTLFunction
    maxTotalThreadsPerObjectThreadgroup: Swift.Int
    maxTotalThreadsPerMeshThreadgroup: Swift.Int
    objectThreadgroupSizeIsMultipleOfThreadExecutionWidth: Swift.Bool
    meshThreadgroupSizeIsMultipleOfThreadExecutionWidth: Swift.Bool
    payloadMemoryLength: Swift.Int
    maxTotalThreadgroupsPerMeshGrid: Swift.Int
    objectBuffers: Metal.MTLPipelineBufferDescriptorArray
    meshBuffers: Metal.MTLPipelineBufferDescriptorArray
    fragmentBuffers: Metal.MTLPipelineBufferDescriptorArray
    rasterSampleCount: Swift.Int
    isAlphaToCoverageEnabled: Swift.Bool
    isAlphaToOneEnabled: Swift.Bool
    isRasterizationEnabled: Swift.Bool
    maxVertexAmplificationCount: Swift.Int
    colorAttachments: Metal.MTLRenderPipelineColorAttachmentDescriptorArray
    depthAttachmentPixelFormat: Metal.MTLPixelFormat
    stencilAttachmentPixelFormat: Metal.MTLPixelFormat
    reset(): void;
    constructor();
}