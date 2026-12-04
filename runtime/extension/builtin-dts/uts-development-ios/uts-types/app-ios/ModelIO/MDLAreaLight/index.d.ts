import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

/**
 * A light source that illuminates a 3D scene from an area with a specific shape.
 */
export class MDLAreaLight extends ModelIO.MDLPhysicallyPlausibleLight{
    /**
     * The radius, in units of local coordinate space, of the area from which light emanates.
     */
    areaRadius: Swift.Float
    /**
     * A vector that controls the roundness of a superelliptical light in the x- and y-axis directions.
     */
    superEllipticPower: Swift.SIMD2<Swift.Float>
    /**
     * The aspect ratio of the light’s shape.
     */
    aspect: Swift.Float
    constructor();
}