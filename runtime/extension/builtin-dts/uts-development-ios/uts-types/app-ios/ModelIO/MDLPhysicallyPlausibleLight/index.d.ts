import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A light source for use in shading models based on real-world physics. 
 */
export class MDLPhysicallyPlausibleLight extends ModelIO.MDLLight{
    /**
     * Sets the light’s color based on a black-body temperature.
     * @paramLabel _
     */
    setColorByTemperature(param1: Swift.Float): void;
    /**
     * The color of the light source.
     */
    color: CoreGraphics.CGColor
    /**
     * The total visible intensity of the light source, in lumens.
     */
    lumens: Swift.Float
    /**
     * The radial angle, in degrees, of the area fully illuminated by the light.
     */
    innerConeAngle: Swift.Float
    /**
     * The radial angle, in degrees, at which the illumination from a spotlight becomes zero.
     */
    outerConeAngle: Swift.Float
    /**
     * The distance from the light source, in units of local coordinate space, at which its illumination begins to diminish.
     */
    attenuationStartDistance: Swift.Float
    /**
     * The distance from the light source, in units of local coordinate space, at which its illumination becomes zero.
     */
    attenuationEndDistance: Swift.Float
    constructor();
}