export * from "./LightType"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A light source that can be attached to a node to illuminate the scene.
 */
export class SCNLight extends ObjectiveC.NSObject{
    /**
     * A constant identifying the general behavior of the light.
     */
    type: SceneKit.SCNLight.LightType
    /**
     * The color of the light. Animatable.
     */
    color: any
    /**
     * The color temperature, in degrees Kelvin, of the light source. Animatable.
     */
    temperature: CoreGraphics.CGFloat
    /**
     * The luminous flux, in lumens, or total brightness of the light. Animatable.
     */
    intensity: CoreGraphics.CGFloat
    /**
     * A name associated with the light.
     */
    name: Swift.String
    /**
     * A Boolean value that determines whether the light casts shadows.
     */
    castsShadow: Swift.Bool
    /**
     * The color of shadows cast by the light. Animatable.
     */
    shadowColor: any
    /**
     * A number that specifies the amount of blurring around the edges of shadows cast by the light. Animatable.
     */
    shadowRadius: CoreGraphics.CGFloat
    /**
     * The size of the shadow map image that SceneKit renders when creating shadows.
     */
    shadowMapSize: CoreFoundation.CGSize
    /**
     * The number of samples from the shadow map that SceneKit uses to render each pixel.
     */
    shadowSampleCount: Swift.Int
    /**
     * The mode SceneKit uses to render shadows.
     */
    shadowMode: SceneKit.SCNShadowMode
    /**
     * The amount of correction to apply to the shadow to prevent rendering artifacts.
     */
    shadowBias: CoreGraphics.CGFloat
    automaticallyAdjustsShadowProjection: Swift.Bool
    maximumShadowDistance: CoreGraphics.CGFloat
    forcesBackFaceCasters: Swift.Bool
    sampleDistributedShadowMaps: Swift.Bool
    shadowCascadeCount: Swift.Int
    shadowCascadeSplittingFactor: CoreGraphics.CGFloat
    /**
     * The orthographic scale SceneKit uses when rendering the shadow map for a directional light.
     */
    orthographicScale: CoreGraphics.CGFloat
    /**
     * The minimum distance between the light and a visible surface for casting shadows. Animatable.
     */
    zNear: CoreGraphics.CGFloat
    /**
     * The maximum distance between the light and a visible surface for casting shadows.
     */
    zFar: CoreGraphics.CGFloat
    /**
     * The distance from the light at which its intensity begins to diminish. Animatable.
     */
    attenuationStartDistance: CoreGraphics.CGFloat
    /**
     * The distance from the light at which its intensity is completely diminished. Animatable.
     */
    attenuationEndDistance: CoreGraphics.CGFloat
    /**
     * The transition curve for the light’s intensity between its attenuation start and end distances. Animatable.
     */
    attenuationFalloffExponent: CoreGraphics.CGFloat
    /**
     * The angle, in degrees, of the area fully lit by a spotlight. Animatable.
     */
    spotInnerAngle: CoreGraphics.CGFloat
    /**
     * The angle, in degrees, of the area partially lit by a spotlight. Animatable.
     */
    spotOuterAngle: CoreGraphics.CGFloat
    /**
     * The URL for a file that contains photometry data describing the intended appearance of the light.
     */
    iesProfileURL: Foundation.URL
    /**
     * Data describing the estimated lighting environment in all directions for a light probe.
     */
    sphericalHarmonicsCoefficients: Foundation.Data
    probeType: SceneKit.SCNLightProbeType
    probeUpdateType: SceneKit.SCNLightProbeUpdateType
    probeExtents: Swift.SIMD3<Swift.Float>
    probeOffset: Swift.SIMD3<Swift.Float>
    parallaxCorrectionEnabled: Swift.Bool
    parallaxExtentsFactor: Swift.SIMD3<Swift.Float>
    parallaxCenterOffset: Swift.SIMD3<Swift.Float>
    probeEnvironment: SceneKit.SCNMaterialProperty
    areaType: SceneKit.SCNLightAreaType
    areaExtents: Swift.SIMD3<Swift.Float>
    areaPolygonVertices: Foundation.NSValue[]
    drawsArea: Swift.Bool
    doubleSided: Swift.Bool
    /**
     * An image or other visual content affecting the shape and color of a light’s illuminated area.
     */
    gobo: SceneKit.SCNMaterialProperty
    /**
     * A mask that defines which categories this light belongs to.
     */
    categoryBitMask: Swift.Int
    constructor();
}