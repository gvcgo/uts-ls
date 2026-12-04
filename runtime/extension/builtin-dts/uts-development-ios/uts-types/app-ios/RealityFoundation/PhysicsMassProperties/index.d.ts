import * as simd from 'simd';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class PhysicsMassProperties{
    static default: RealityKit.PhysicsMassProperties
    mass: Swift.Float
    inertia: Swift.SIMD3<Swift.Float>
    centerOfMass: [Swift.SIMD3<Swift.Float>, simd.simd_quatf]
    constructor();
    /**
     * @paramLabel mass
     * @paramLabel inertia
     * @paramLabel centerOfMass
     */
    constructor(mass: Swift.Float, inertia: Swift.SIMD3<Swift.Float>, centerOfMass: [Swift.SIMD3<Swift.Float>, simd.simd_quatf]);
    /**
     * @paramLabel shape
     * @paramLabel density
     */
    constructor(shape: RealityKit.ShapeResource, density: Swift.Float);
    /**
     * @paramLabel shape
     * @paramLabel mass
     */
    constructor(shape: RealityKit.ShapeResource, mass: Swift.Float);
}