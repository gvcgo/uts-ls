import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * A collection of points in the world coordinate space of the AR session.
 */
export class ARPointCloud extends ObjectiveC.NSObject{
    /**
     * The list of detected points.
     */
    points: Swift.SIMD3<Swift.Float>[]
    /**
     * A list of unique identifiers corresponding to detected feature points.
     */
    identifiers: Swift.UInt64[]
}