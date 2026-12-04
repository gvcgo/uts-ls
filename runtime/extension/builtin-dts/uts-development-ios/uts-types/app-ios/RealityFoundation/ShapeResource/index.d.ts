import * as simd from 'simd';
import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export class ShapeResource{
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    /**
     * @paramLabel rotation
     */
    offsetBy(rotation: simd.simd_quatf): RealityKit.ShapeResource;
    /**
     * @paramLabel translation
     */
    offsetBy(translation: Swift.SIMD3<Swift.Float>): RealityKit.ShapeResource;
    /**
     * @paramLabel rotation
     * @paramLabel translation
     */
    offsetBy(rotation: simd.simd_quatf, translation: Swift.SIMD3<Swift.Float>): RealityKit.ShapeResource;
    /**
     * @paramLabel size
     */
    static generateBox(size: Swift.SIMD3<Swift.Float>): RealityKit.ShapeResource;
    /**
     * @paramLabel width
     * @paramLabel height
     * @paramLabel depth
     */
    static generateBox(width: Swift.Float, height: Swift.Float, depth: Swift.Float): RealityKit.ShapeResource;
    /**
     * @paramLabel height
     * @paramLabel radius
     */
    static generateCapsule(height: Swift.Float, radius: Swift.Float): RealityKit.ShapeResource;
    /**
     * @paramLabel from
     */
    static generateConvex(from: Swift.SIMD3<Swift.Float>[]): RealityKit.ShapeResource;
    /**
     * @paramLabel from
     */
    static generateConvex(from: RealityKit.MeshResource): RealityKit.ShapeResource;
    /**
     * @paramLabel radius
     */
    static generateSphere(radius: Swift.Float): RealityKit.ShapeResource;
}