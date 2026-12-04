import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class ModelEntity extends RealityKit.Entity{
    constructor();
    /**
     * @paramLabel mesh
     * @paramLabel materials
     */
    constructor(mesh: RealityKit.MeshResource, materials: RealityKit.Material[]);
    /**
     * @paramLabel mesh
     * @paramLabel materials
     * @paramLabel collisionShape
     * @paramLabel mass
     */
    constructor(mesh: RealityKit.MeshResource, materials: RealityKit.Material[], collisionShape: RealityKit.ShapeResource, mass: Swift.Float);
    /**
     * @paramLabel mesh
     * @paramLabel materials
     * @paramLabel collisionShapes
     * @paramLabel mass
     */
    constructor(mesh: RealityKit.MeshResource, materials: RealityKit.Material[], collisionShapes: RealityKit.ShapeResource[], mass: Swift.Float);
}