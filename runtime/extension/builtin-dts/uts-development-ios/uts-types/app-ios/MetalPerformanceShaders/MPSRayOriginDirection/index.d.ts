import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A 3D ray with an origin and a direction.
 */
export class MPSRayOriginDirection{
    constructor();
    /**
     * @paramLabel origin
     * @paramLabel direction
     */
    constructor(origin: Swift.SIMD3<Swift.Float>, direction: Swift.SIMD3<Swift.Float>);
}