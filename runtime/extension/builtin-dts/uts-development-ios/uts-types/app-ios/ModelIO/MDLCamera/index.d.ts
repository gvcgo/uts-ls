import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';
import * as simd from 'simd';

/**
 * A point of view for rendering a 3D scene, along with a set of parameters describing an intended appearance for rendering.
 */
export class MDLCamera extends ModelIO.MDLObject{
    /**
     * A transformation matrix that determines the extent of a scene visible to the camera. 
     */
    projectionMatrix: simd.simd_float4x4
    /**
     * The style of projection transform used by the camera.
     */
    projection: ModelIO.MDLCameraProjection
    /**
     * Moves the camera such that the specified bounding box lies entirely within the camera’s field of view. 
     * @paramLabel _
     * @paramLabel setNearAndFar
     */
    frameBoundingBox(param1: ModelIO.MDLAxisAlignedBoundingBox, setNearAndFar: Swift.Bool): void;
    /**
     * Sets the camera’s position and orients the camera to face toward the specified point.
     * @paramLabel at
     */
    look(at: Swift.SIMD3<Swift.Float>): void;
    /**
     * Sets the camera’s position and orients the camera to face toward the specified point.
     * @paramLabel at
     * @paramLabel from
     */
    look(at: Swift.SIMD3<Swift.Float>, from: Swift.SIMD3<Swift.Float>): void;
    /**
     * Returns a point, in 3D world coordinates, corresponding to the specified 2D view coordinates.
     * @paramLabel to
     * @paramLabel forViewPort
     */
    ray(to: Swift.SIMD2<Swift.Int32>, forViewPort: Swift.SIMD2<Swift.Int32>): Swift.SIMD3<Swift.Float>;
    /**
     * The camera's near depth limit.
     */
    nearVisibilityDistance: Swift.Float
    /**
     * The camera’s far depth limit.
     */
    farVisibilityDistance: Swift.Float
    /**
     * The scale factor to meters from the world coordinate system containing the camera.
     */
    worldToMetersConversionScale: Swift.Float
    /**
     * The first coefficient for determining the radial distortion applied to pixels rendered using the camera.
     */
    barrelDistortion: Swift.Float
    /**
     * The second coefficient for determining the radial distortion applied to pixels rendered using the camera.
     */
    fisheyeDistortion: Swift.Float
    /**
     * The amount of radial light attenuation around the edges of an image rendered using the camera.
     */
    opticalVignetting: Swift.Float
    /**
     * The amount of radial color shift around the edges of an image rendered using the camera.
     */
    chromaticAberration: Swift.Float
    /**
     * The focal length, in millimeters, of the camera’s simulated lens.
     */
    focalLength: Swift.Float
    /**
     * The distance, in meters, at which the lens is focused.
     */
    focusDistance: Swift.Float
    /**
     * The camera’s field of view, in degrees.
     */
    fieldOfView: Swift.Float
    /**
     * The relative aperture ratio of the camera’s simulated lens.
     */
    fStop: Swift.Float
    /**
     * The number of blades in the camera’s simulated aperture.
     */
    apertureBladeCount: Swift.Int
    /**
     * The maximum diameter, in millimeters on the imaging plane, at which light from a point source should appear in an image rendered using the camera.
     */
    maximumCircleOfConfusion: Swift.Float
    /**
     * Creates and returns a texture, based on the camera’s aperture blade count, to be used in rendering out-of-focus highlights in a scene.
     * @paramLabel withSize
     */
    bokehKernel(withSize: Swift.SIMD2<Swift.Int32>): ModelIO.MDLTexture;
    /**
     * The duration, in seconds, for which the camera’s simulated shutter is open during each frame. 
     */
    shutterOpenInterval: Swift.Double
    /**
     * The height, in millimeters, of the camera’s simulated imaging surface.
     */
    sensorVerticalAperture: Swift.Float
    /**
     * The ratio of width to height for the camera’s simulated imaging surface.
     */
    sensorAspect: Swift.Float
    /**
     * The horizontal and vertical scale factors that determine the active region of the sensor.
     */
    sensorEnlargement: Swift.SIMD2<Swift.Float>
    /**
     * The horizontal and vertical offsets, in millimeters, of the center of the camera image relative to the center of the simulated lens.
     */
    sensorShift: Swift.SIMD2<Swift.Float>
    /**
     * Red, green, and blue factors to be used in brightening darker areas of the camera’s image.
     */
    flash: Swift.SIMD3<Swift.Float>
    /**
     * Two parameters that determine the brightness compression curve for colors in the camera’s image.
     */
    exposureCompression: Swift.SIMD2<Swift.Float>
    /**
     * Red, green, and blue factors that scale each color channel in the camera’s image.
     */
    exposure: Swift.SIMD3<Swift.Float>
    constructor();
}