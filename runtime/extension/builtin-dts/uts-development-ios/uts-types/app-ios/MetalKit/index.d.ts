export * from "./MTKViewDelegate"
export * from "./MTKView"
export * from "./MTKTextureLoader"
export * from "./MTKSubmesh"
export * from "./MTKModelError"
export * from "./MTKMeshBufferAllocator"
export * from "./MTKMeshBuffer"
export * from "./MTKMesh"

import * as ModelIO from 'ModelIO';
import * as Metal from 'Metal';

/**
 * @paramLabel _
 */
export function MTKMetalVertexDescriptorFromModelIO(param1: ModelIO.MDLVertexDescriptor): Metal.MTLVertexDescriptor;
/**
 * @paramLabel _
 */
export function MTKMetalVertexFormatFromModelIO(param1: ModelIO.MDLVertexFormat): Metal.MTLVertexFormat;
/**
 * @paramLabel _
 */
export function MTKModelIOVertexDescriptorFromMetal(param1: Metal.MTLVertexDescriptor): ModelIO.MDLVertexDescriptor;
/**
 * @paramLabel _
 */
export function MTKModelIOVertexFormatFromMetal(param1: Metal.MTLVertexFormat): ModelIO.MDLVertexFormat;
/**
 * @paramLabel _
 */
export function MTKModelIOVertexDescriptorFromMetalWithError(param1: Metal.MTLVertexDescriptor): ModelIO.MDLVertexDescriptor;
/**
 * @paramLabel _
 */
export function MTKMetalVertexDescriptorFromModelIOWithError(param1: ModelIO.MDLVertexDescriptor): Metal.MTLVertexDescriptor;