import * as RealityFoundation from 'RealityFoundation';

export interface MeshBufferContainer{
    buffers: 
    positions: RealityFoundation.MeshBuffer<Swift.SIMD3>
    normals: RealityFoundation.MeshBuffer<Swift.SIMD3>
    tangents: RealityFoundation.MeshBuffer<Swift.SIMD3>
    bitangents: RealityFoundation.MeshBuffer<Swift.SIMD3>
    textureCoordinates: RealityFoundation.MeshBuffer<Swift.SIMD2>
}