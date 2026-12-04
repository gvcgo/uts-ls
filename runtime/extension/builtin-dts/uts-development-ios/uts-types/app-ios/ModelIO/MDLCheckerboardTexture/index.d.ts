import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A generator of texel data that creates a checkerboard pattern with two specified colors.
 */
export class MDLCheckerboardTexture extends ModelIO.MDLTexture{
    /**
     * Initializes a checkerboard texture with the specified colors and other properties.
     * @paramLabel divisions
     * @paramLabel name
     * @paramLabel dimensions
     * @paramLabel channelCount
     * @paramLabel channelEncoding
     * @paramLabel color1
     * @paramLabel color2
     */
    constructor(divisions: Swift.Float, name: Swift.String, dimensions: Swift.SIMD2<Swift.Int32>, channelCount: Swift.Int32, channelEncoding: ModelIO.MDLTextureChannelEncoding, color1: CoreGraphics.CGColor, color2: CoreGraphics.CGColor);
    /**
     * The number of squares along each dimension in the checkerboard pattern.
     */
    divisions: Swift.Float
    /**
     * The color for half of the squares in the checkerboard pattern.
     */
    color1: CoreGraphics.CGColor
    /**
     * The color for the other half of the squares in the checkerboard pattern.
     */
    color2: CoreGraphics.CGColor
    /**
     * Initializes a checkerboard texture with the specified colors and other properties.
     */
    constructor();
    /**
     * Initializes a checkerboard texture with the specified colors and other properties.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Initializes a checkerboard texture with the specified colors and other properties.
     * @paramLabel named
     * @paramLabel bundle
     */
    constructor(named: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a checkerboard texture with the specified colors and other properties.
     * @paramLabel named
     * @paramLabel assetResolver
     */
    constructor(named: Swift.String, assetResolver: ModelIO.MDLAssetResolver);
    /**
     * Initializes a checkerboard texture with the specified colors and other properties.
     * @paramLabel cubeWithImagesNamed
     */
    constructor(cubeWithImagesNamed: Swift.String[]);
    /**
     * Initializes a checkerboard texture with the specified colors and other properties.
     * @paramLabel cubeWithImagesNamed
     * @paramLabel bundle
     */
    constructor(cubeWithImagesNamed: Swift.String[], bundle: Foundation.Bundle);
    /**
     * Initializes a checkerboard texture with the specified colors and other properties.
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