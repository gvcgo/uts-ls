import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A 3D ray with an origin, a direction, and an intersection distance range from the origin.
 */
export class MPSRayOriginMinDistanceDirectionMaxDistance{
    constructor();
    /**
     * @paramLabel origin
     * @paramLabel minDistance
     * @paramLabel direction
     * @paramLabel maxDistance
     */
    constructor(origin: MetalPerformanceShaders._MPSPackedFloat3, minDistance: Swift.Float, direction: MetalPerformanceShaders._MPSPackedFloat3, maxDistance: Swift.Float);
}