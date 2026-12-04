import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An intersection result that contains the distance from the ray origin to the intersection point.
 */
export class MPSIntersectionDistance{
    constructor();
    /**
     * @paramLabel distance
     */
    constructor(distance: Swift.Float);
}