export * from "./Contents"
export * from "./Instance"
export * from "./Model"
export * from "./Part"

import * as RealityFoundation from 'RealityFoundation';
import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export class MeshResource{
    expectedMaterialCount: Swift.Int
    bounds: RealityKit.BoundingBox
    /**
     * @paramLabel size
     * @paramLabel cornerRadius
     */
    static generateBox(size: Swift.Float, cornerRadius: Swift.Float): RealityKit.MeshResource;
    /**
     * @paramLabel size
     * @paramLabel cornerRadius
     */
    static generateBox(size: Swift.SIMD3<Swift.Float>, cornerRadius: Swift.Float): RealityKit.MeshResource;
    /**
     * @paramLabel width
     * @paramLabel height
     * @paramLabel depth
     * @paramLabel cornerRadius
     * @paramLabel splitFaces
     */
    static generateBox(width: Swift.Float, height: Swift.Float, depth: Swift.Float, cornerRadius: Swift.Float, splitFaces: Swift.Bool): RealityKit.MeshResource;
    /**
     * @paramLabel width
     * @paramLabel height
     * @paramLabel cornerRadius
     */
    static generatePlane(width: Swift.Float, height: Swift.Float, cornerRadius: Swift.Float): RealityKit.MeshResource;
    /**
     * @paramLabel width
     * @paramLabel depth
     * @paramLabel cornerRadius
     */
    static generatePlane(width: Swift.Float, depth: Swift.Float, cornerRadius: Swift.Float): RealityKit.MeshResource;
    /**
     * @paramLabel radius
     */
    static generateSphere(radius: Swift.Float): RealityKit.MeshResource;
    contents: RealityKit.MeshResource.Contents
    /**
     * @paramLabel with
     */
    replace(_with: RealityKit.MeshResource.Contents): void;
    /**
     * @paramLabel with
     */
    replaceAsync(_with: RealityKit.MeshResource.Contents): RealityKit.LoadRequest<RealityKit.MeshResource>;
    /**
     * @paramLabel from
     */
    static generate(from: RealityKit.MeshResource.Contents): RealityKit.MeshResource;
    /**
     * @paramLabel from
     */
    static generateAsync(from: RealityKit.MeshResource.Contents): RealityKit.LoadRequest<RealityKit.MeshResource>;
    /**
     * @paramLabel from
     */
    static generate(from: RealityFoundation.MeshDescriptor[]): RealityKit.MeshResource;
    /**
     * @paramLabel from
     */
    static generateAsync(from: RealityFoundation.MeshDescriptor[]): RealityKit.LoadRequest<RealityKit.MeshResource>;
}