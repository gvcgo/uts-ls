import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * The abstract superclass for objects that describe light sources in a scene. 
 */
export class MDLLight extends ModelIO.MDLObject{
    /**
     * Returns the radiance of the light as received at a specific point in the same scene, expressed using the specified color space.
     * @paramLabel atPoint
     */
    irradiance(atPoint: Swift.SIMD3<Swift.Float>): Swift.Unmanaged<CoreGraphics.CGColor>;
    /**
     * Returns the radiance of the light as received at a specific point in the same scene, expressed using the specified color space.
     * @paramLabel atPoint
     * @paramLabel colorSpace
     */
    irradiance(atPoint: Swift.SIMD3<Swift.Float>, colorSpace: CoreGraphics.CGColorSpace): Swift.Unmanaged<CoreGraphics.CGColor>;
    /**
     * The type of the light.
     */
    lightType: ModelIO.MDLLightType
    /**
     * The name of the Core Graphics color space to be used for interpreting the light's color information.
     */
    colorSpace: Swift.String
    constructor();
}