import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Estimated environmental lighting information associated with a captured video frame in a face-tracking AR session.
 */
export class ARDirectionalLightEstimate extends ARKit.ARLightEstimate{
    /**
     * Data describing the estimated lighting environment in all directions. 
     */
    sphericalHarmonicsCoefficients: Foundation.Data
    /**
     * A vector indicating the orientation of the strongest directional light source in the scene.
     */
    primaryLightDirection: Swift.SIMD3<Swift.Float>
    /**
     * The estimated intensity, in lumens, of the strongest directional light source in the scene.
     */
    primaryLightIntensity: CoreGraphics.CGFloat
}