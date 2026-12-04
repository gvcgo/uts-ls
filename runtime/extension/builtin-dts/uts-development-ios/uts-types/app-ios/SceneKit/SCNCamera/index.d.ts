import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as SceneKit from 'SceneKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A set of camera attributes that can be attached to a node to provide a point of view for displaying the scene.
 */
export class SCNCamera extends ObjectiveC.NSObject{
    /**
     * A name associated with the camera object.
     */
    name: Swift.String
    /**
     * The vertical or horizontal viewing angle of the camera.
     */
    fieldOfView: CoreGraphics.CGFloat
    /**
     * The axis used to determine field of view or orthographic scale.
     */
    projectionDirection: SceneKit.SCNCameraProjectionDirection
    /**
     * The camera's focal length, in millimeters.
     */
    focalLength: CoreGraphics.CGFloat
    /**
     * The vertical size of the camera's imaging plane, in millimeters.
     */
    sensorHeight: CoreGraphics.CGFloat
    /**
     * The camera's near depth limit. Animatable.
     */
    zNear: Swift.Double
    /**
     * The camera’s far depth limit. Animatable.
     */
    zFar: Swift.Double
    /**
     * A Boolean value that determines whether the camera automatically adjusts its 
 and 
 depth limits.
     */
    automaticallyAdjustsZRange: Swift.Bool
    /**
     * A Boolean value that determines whether the camera uses an orthographic projection.
     */
    usesOrthographicProjection: Swift.Bool
    /**
     * Specifies the camera’s magnification factor when using an orthographic projection.
     */
    orthographicScale: Swift.Double
    /**
     * The camera’s projection transformation.
     */
    projectionTransform: SceneKit.SCNMatrix4
    /**
     * @paramLabel withViewportSize
     */
    projectionTransform(withViewportSize: CoreFoundation.CGSize): SceneKit.SCNMatrix4;
    /**
     * A Boolean value that determines whether SceneKit renders depth-of-field blur effects for the camera.
     */
    wantsDepthOfField: Swift.Bool
    /**
     * The distance from the camera at which objects appear in sharp focus. Animatable.
     */
    focusDistance: CoreGraphics.CGFloat
    /**
     * The number of pixel samples SceneKit uses to create depth-of-field blur effects.
     */
    focalBlurSampleCount: Swift.Int
    /**
     * The physical camera aperture simulated by SceneKit for depth-of-field effects. Animatable.
     */
    fStop: CoreGraphics.CGFloat
    /**
     * The number of physical camera aperture blades simulated by SceneKit for depth-of-field effects.
     */
    apertureBladeCount: Swift.Int
    /**
     * A factor that determines the intensity of motion blur effects. Animatable.
     */
    motionBlurIntensity: CoreGraphics.CGFloat
    /**
     * The intensity of the screen-space ambient occlusion effect applied in camera rendering.
     */
    screenSpaceAmbientOcclusionIntensity: CoreGraphics.CGFloat
    /**
     * The distance, in units of scene space, at which ambient occlusion takes effect.
     */
    screenSpaceAmbientOcclusionRadius: CoreGraphics.CGFloat
    /**
     * An offset for modulating ambient occlusion effects.
     */
    screenSpaceAmbientOcclusionBias: CoreGraphics.CGFloat
    /**
     * The maximum depth difference, in units of scene space, at which to apply ambient occlusion effects. 
     */
    screenSpaceAmbientOcclusionDepthThreshold: CoreGraphics.CGFloat
    /**
     * The magnitude of the blur effect applied to create ambient occlusion shadows.
     */
    screenSpaceAmbientOcclusionNormalThreshold: CoreGraphics.CGFloat
    /**
     * A Boolean value that determines whether SceneKit applies High Dynamic Range (HDR) postprocessing effects to a scene.
     */
    wantsHDR: Swift.Bool
    /**
     * A logarithmic bias that adjusts the results of SceneKit’s tone mapping operation, brightening or darkening the visible scene.
     */
    exposureOffset: CoreGraphics.CGFloat
    /**
     * The luminance level to use as the midpoint of a tone mapping curve.
     */
    averageGray: CoreGraphics.CGFloat
    /**
     * The luminance level to use as the upper end of a tone mapping curve.
     */
    whitePoint: CoreGraphics.CGFloat
    /**
     * A Boolean value that determines whether SceneKit automatically adjusts the exposure level.
     */
    wantsExposureAdaptation: Swift.Bool
    /**
     * The relative duration of automatically animated exposure transitions from dark to bright areas.
     */
    exposureAdaptationBrighteningSpeedFactor: CoreGraphics.CGFloat
    /**
     * The relative duration of automatically animated exposure transitions from bright to dark areas.
     */
    exposureAdaptationDarkeningSpeedFactor: CoreGraphics.CGFloat
    /**
     * The minimum exposure value to use in tone mapping.
     */
    minimumExposure: CoreGraphics.CGFloat
    /**
     * The minimum exposure value to use in tone mapping.
     */
    maximumExposure: CoreGraphics.CGFloat
    /**
     * The brightness threshold at which to apply a bloom effect to highlights in the rendered scene. Animatable.
     */
    bloomThreshold: CoreGraphics.CGFloat
    bloomIterationCount: Swift.Int
    bloomIterationSpread: CoreGraphics.CGFloat
    /**
     * The magnitude of bloom effect to apply to highlights in the rendered scene. Animatable.
     */
    bloomIntensity: CoreGraphics.CGFloat
    /**
     * The radius, in pixels, for the blurring portion of the bloom effect applied to highlights in the rendered scene. Animatable.
     */
    bloomBlurRadius: CoreGraphics.CGFloat
    /**
     * The amount of the rendered scene to darken with a vignette effect.
     */
    vignettingPower: CoreGraphics.CGFloat
    /**
     * The magnitude of vignette (darkening around edges) effect to apply to the rendered scene.
     */
    vignettingIntensity: CoreGraphics.CGFloat
    /**
     * The magnitude of color fringing effect to apply to the rendered scene.
     */
    colorFringeStrength: CoreGraphics.CGFloat
    /**
     * The blend factor for fading the color fringing effect applied to the rendered scene.
     */
    colorFringeIntensity: CoreGraphics.CGFloat
    /**
     * An adjustment factor to apply to the overall color saturation of the rendered scene.
     */
    saturation: CoreGraphics.CGFloat
    /**
     * An adjustment factor to apply to the overall visual contrast of the rendered scene.
     */
    contrast: CoreGraphics.CGFloat
    grainIntensity: CoreGraphics.CGFloat
    grainScale: CoreGraphics.CGFloat
    grainIsColored: Swift.Bool
    whiteBalanceTemperature: CoreGraphics.CGFloat
    whiteBalanceTint: CoreGraphics.CGFloat
    /**
     * A texture for applying color grading effects to the entire rendered scene.
     */
    colorGrading: SceneKit.SCNMaterialProperty
    /**
     * A mask that defines which categories this camera belongs to.
     */
    categoryBitMask: Swift.Int
    constructor();
    /**
     * The maximum amount of blurring, in pixels, applied to areas outside the camera’s depth of field. Animatable.
     */
    focalBlurRadius: CoreGraphics.CGFloat
    /**
     * The camera's field of view, in degrees, on the horizontal axis. Animatable.
     */
    xFov: Swift.Double
    /**
     * The camera’s field of view, in degrees, on the vertical axis. Animatable.
     */
    yFov: Swift.Double
    /**
     * A factor that determines the transition between in-focus and out-of-focus areas. Animatable.
     */
    aperture: CoreGraphics.CGFloat
    /**
     * The width of the distance range at which objects appear in sharp focus. Animatable.
     */
    focalSize: CoreGraphics.CGFloat
    /**
     * The distance from the camera at which objects appear in sharp focus. Animatable.
     */
    focalDistance: CoreGraphics.CGFloat
}