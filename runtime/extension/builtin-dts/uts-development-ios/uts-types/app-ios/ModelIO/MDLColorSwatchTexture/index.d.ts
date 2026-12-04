import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A generator of texel data that creates a gradient between two specified colors. 
 */
export class MDLColorSwatchTexture extends ModelIO.MDLTexture{
    /**
     * Initializes a texture that creates a vertical gradient between two color temperatures.
     * @paramLabel colorTemperatureGradientFrom
     * @paramLabel toColorTemperature
     * @paramLabel name
     * @paramLabel textureDimensions
     */
    constructor(colorTemperatureGradientFrom: Swift.Float, toColorTemperature: Swift.Float, name: Swift.String, textureDimensions: Swift.SIMD2<Swift.Int32>);
    /**
     * Initializes a texture that creates a vertical gradient between two color temperatures.
     * @paramLabel colorGradientFrom
     * @paramLabel to
     * @paramLabel name
     * @paramLabel textureDimensions
     */
    constructor(colorGradientFrom: CoreGraphics.CGColor, to: CoreGraphics.CGColor, name: Swift.String, textureDimensions: Swift.SIMD2<Swift.Int32>);
    /**
     * Initializes a texture that creates a vertical gradient between two color temperatures.
     */
    constructor();
    /**
     * Initializes a texture that creates a vertical gradient between two color temperatures.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Initializes a texture that creates a vertical gradient between two color temperatures.
     * @paramLabel named
     * @paramLabel bundle
     */
    constructor(named: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a texture that creates a vertical gradient between two color temperatures.
     * @paramLabel named
     * @paramLabel assetResolver
     */
    constructor(named: Swift.String, assetResolver: ModelIO.MDLAssetResolver);
    /**
     * Initializes a texture that creates a vertical gradient between two color temperatures.
     * @paramLabel cubeWithImagesNamed
     */
    constructor(cubeWithImagesNamed: Swift.String[]);
    /**
     * Initializes a texture that creates a vertical gradient between two color temperatures.
     * @paramLabel cubeWithImagesNamed
     * @paramLabel bundle
     */
    constructor(cubeWithImagesNamed: Swift.String[], bundle: Foundation.Bundle);
    /**
     * Initializes a texture that creates a vertical gradient between two color temperatures.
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