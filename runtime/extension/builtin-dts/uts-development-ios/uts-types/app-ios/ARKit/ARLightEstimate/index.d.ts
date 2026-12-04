import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';

/**
 * Estimated scene lighting information associated with a captured video frame in an AR session. 
 */
export class ARLightEstimate extends ObjectiveC.NSObject{
    /**
     * The estimated intensity, in lumens, of ambient light throughout the scene. 
     */
    ambientIntensity: CoreGraphics.CGFloat
    /**
     * The estimated color temperature, in degrees Kelvin, of ambient light throughout the scene.
     */
    ambientColorTemperature: CoreGraphics.CGFloat
}