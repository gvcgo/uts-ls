import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A generator of texel data that creates cube textures using a physically realistic simulation of the sunlit sky.
 */
export class MDLSkyCubeTexture extends ModelIO.MDLTexture{
    /**
     * Initializes a sky cube texture object with the specified parameters.
     * @paramLabel name
     * @paramLabel channelEncoding
     * @paramLabel textureDimensions
     * @paramLabel turbidity
     * @paramLabel sunElevation
     * @paramLabel upperAtmosphereScattering
     * @paramLabel groundAlbedo
     */
    constructor(name: Swift.String, channelEncoding: ModelIO.MDLTextureChannelEncoding, textureDimensions: Swift.SIMD2<Swift.Int32>, turbidity: Swift.Float, sunElevation: Swift.Float, upperAtmosphereScattering: Swift.Float, groundAlbedo: Swift.Float);
    /**
     * Initializes a sky cube texture object with the specified parameters.
     * @paramLabel name
     * @paramLabel channelEncoding
     * @paramLabel textureDimensions
     * @paramLabel turbidity
     * @paramLabel sunElevation
     * @paramLabel sunAzimuth
     * @paramLabel upperAtmosphereScattering
     * @paramLabel groundAlbedo
     */
    constructor(name: Swift.String, channelEncoding: ModelIO.MDLTextureChannelEncoding, textureDimensions: Swift.SIMD2<Swift.Int32>, turbidity: Swift.Float, sunElevation: Swift.Float, sunAzimuth: Swift.Float, upperAtmosphereScattering: Swift.Float, groundAlbedo: Swift.Float);
    /**
     * Generates new texel data matching the current sky parameters.
     */
    update(): void;
    /**
     * The cloudiness or haziness of the simulated sky.
     */
    turbidity: Swift.Float
    /**
     * The sun’s position in the simulated sky.
     */
    sunElevation: Swift.Float
    sunAzimuth: Swift.Float
    /**
     * A factor that influences the color of the simulated sky.
     */
    upperAtmosphereScattering: Swift.Float
    /**
     * A factor that influences the clarity of the simulated sky.
     */
    groundAlbedo: Swift.Float
    /**
     * The angle, in radians relative to center, below which to render the ground color.
     */
    horizonElevation: Swift.Float
    /**
     * The color of the simulated ground.
     */
    groundColor: CoreGraphics.CGColor
    /**
     * The amount of gamma correction to apply during tone mapping.
     */
    gamma: Swift.Float
    /**
     * The amount of exposure compensation to apply during tone mapping.
     */
    exposure: Swift.Float
    /**
     * The amount of brightness enhancement to apply during tone mapping.
     */
    brightness: Swift.Float
    /**
     * The amount of contrast enhancement to apply during tone mapping.
     */
    contrast: Swift.Float
    /**
     * The amount of saturation enhancement to apply during tone mapping.
     */
    saturation: Swift.Float
    /**
     * Two parameters that determine the brightness compression curve for colors in the texture image.
     */
    highDynamicRangeCompression: Swift.SIMD2<Swift.Float>
    /**
     * Initializes a sky cube texture object with the specified parameters.
     */
    constructor();
    /**
     * Initializes a sky cube texture object with the specified parameters.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Initializes a sky cube texture object with the specified parameters.
     * @paramLabel named
     * @paramLabel bundle
     */
    constructor(named: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a sky cube texture object with the specified parameters.
     * @paramLabel named
     * @paramLabel assetResolver
     */
    constructor(named: Swift.String, assetResolver: ModelIO.MDLAssetResolver);
    /**
     * Initializes a sky cube texture object with the specified parameters.
     * @paramLabel cubeWithImagesNamed
     */
    constructor(cubeWithImagesNamed: Swift.String[]);
    /**
     * Initializes a sky cube texture object with the specified parameters.
     * @paramLabel cubeWithImagesNamed
     * @paramLabel bundle
     */
    constructor(cubeWithImagesNamed: Swift.String[], bundle: Foundation.Bundle);
    /**
     * Initializes a sky cube texture object with the specified parameters.
     * @paramLabel data
     * @paramLabel topLeftOrigin
     * @paramLabel name
     * @paramLabel dimensions
     * @paramLabel rowStride
     * @paramLabel channelCount
     * @paramLabel channelEncoding
     * @paramLabel isCube
     */
    constructor(data: Foundation.Data, topLeftOrigin: Swift.Bool, name: Swift.String, dimensions: Swift.SIMD2<Swift.Int32>, rowStride: Swift.Int, channelCount: Swift.Int, channelEncoding: ModelIO.MDLTextureChannelEncoding, isCube: Swift.Bool);
}