import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A 3D ray with an origin, a direction, and a mask to filter out intersections.
 */
export class MPSRayOriginMaskDirectionMaxDistance{
    constructor();
    /**
     * @paramLabel origin
     * @paramLabel mask
     * @paramLabel direction
     * @paramLabel maxDistance
     */
    constructor(origin: MetalPerformanceShaders._MPSPackedFloat3, mask: Swift.UInt32, direction: MetalPerformanceShaders._MPSPackedFloat3, maxDistance: Swift.Float);
}