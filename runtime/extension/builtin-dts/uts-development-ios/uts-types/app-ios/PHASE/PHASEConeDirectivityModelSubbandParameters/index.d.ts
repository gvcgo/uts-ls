import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A data set that projects sound of a certain frequency outward in the shape of a cone.
 */
export class PHASEConeDirectivityModelSubbandParameters extends ObjectiveC.NSObject{
    /**
     * Creates a data set that projects sound of a certain frequency outward in the shape of a cone.
     */
    constructor();
    /**
     * Configures a focus area for cone-based sound directivity.
     * @paramLabel innerAngle
     * @paramLabel outerAngle
     */
    setAngles(innerAngle: Swift.Double, outerAngle: Swift.Double): void;
    /**
     * A frequency in the audio spectrum where the subband resonates most.
     */
    frequency: Swift.Double
    /**
     * An angle, in degrees, that determines the size of the audio emitting area inside the cone.
     */
    innerAngle: Swift.Double
    /**
     * An angle, in degrees, that determines the size of the audio emitting area outside the cone.
     */
    outerAngle: Swift.Double
    /**
     * The loudness of the audio the outside area of the cone emits.
     */
    outerGain: Swift.Double
}