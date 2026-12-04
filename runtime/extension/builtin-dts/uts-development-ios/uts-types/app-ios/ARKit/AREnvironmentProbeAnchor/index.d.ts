import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that provides environmental lighting information for a specific area of space in a world-tracking AR session.
 */
export class AREnvironmentProbeAnchor extends ARKit.ARAnchor{
    /**
     * A cube-map texture that represents the view in all directions from the probe anchor's position. 
     */
    environmentTexture: Metal.MTLTexture
    /**
     * The area around the anchor's position that contains the texture.
     */
    extent: Swift.SIMD3<Swift.Float>
    /**
     * Creates a new anchor object with a descriptive name.
     * @paramLabel transform
     * @paramLabel extent
     */
    constructor(transform: simd.simd_float4x4, extent: Swift.SIMD3<Swift.Float>);
    /**
     * Creates a new anchor object with a descriptive name.
     * @paramLabel name
     * @paramLabel transform
     * @paramLabel extent
     */
    constructor(name: Swift.String, transform: simd.simd_float4x4, extent: Swift.SIMD3<Swift.Float>);
    /**
     * Creates a new anchor object with a descriptive name.
     * @paramLabel transform
     */
    constructor(transform: simd.simd_float4x4);
    /**
     * Creates a new anchor object with a descriptive name.
     * @paramLabel name
     * @paramLabel transform
     */
    constructor(name: Swift.String, transform: simd.simd_float4x4);
}