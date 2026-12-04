import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class ModelComponent{
    mesh: RealityKit.MeshResource
    materials: RealityKit.Material[]
    boundsMargin: Swift.Float
    /**
     * @paramLabel mesh
     * @paramLabel materials
     */
    constructor(mesh: RealityKit.MeshResource, materials: RealityKit.Material[]);
}