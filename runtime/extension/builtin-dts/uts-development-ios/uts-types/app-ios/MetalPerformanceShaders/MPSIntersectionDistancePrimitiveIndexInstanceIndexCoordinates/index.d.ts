import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An intersection result that contains the origin-intersection distance, intersected primitive and instance indices, and intersection point coordinates.
 */
export class MPSIntersectionDistancePrimitiveIndexInstanceIndexCoordinates{
    constructor();
    /**
     * @paramLabel distance
     * @paramLabel primitiveIndex
     * @paramLabel instanceIndex
     * @paramLabel coordinates
     */
    constructor(distance: Swift.Float, primitiveIndex: Swift.UInt32, instanceIndex: Swift.UInt32, coordinates: Swift.SIMD2<Swift.Float>);
}