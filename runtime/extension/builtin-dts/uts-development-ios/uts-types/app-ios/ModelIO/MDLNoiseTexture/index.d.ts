import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A generator of texel data that creates a field of random noise.
 */
export class MDLNoiseTexture extends ModelIO.MDLTexture{
    /**
     * Initializes a noise texture that creates random directional noise.
     * @paramLabel vectorNoiseWithSmoothness
     * @paramLabel name
     * @paramLabel textureDimensions
     * @paramLabel channelEncoding
     */
    constructor(vectorNoiseWithSmoothness: Swift.Float, name: Swift.String, textureDimensions: Swift.SIMD2<Swift.Int32>, channelEncoding: ModelIO.MDLTextureChannelEncoding);
    /**
     * Initializes a noise texture that creates random directional noise.
     * @paramLabel scalarNoiseWithSmoothness
     * @paramLabel name
     * @paramLabel textureDimensions
     * @paramLabel channelCount
     * @paramLabel channelEncoding
     * @paramLabel grayscale
     */
    constructor(scalarNoiseWithSmoothness: Swift.Float, name: Swift.String, textureDimensions: Swift.SIMD2<Swift.Int32>, channelCount: Swift.Int32, channelEncoding: ModelIO.MDLTextureChannelEncoding, grayscale: Swift.Bool);
    /**
     * Initializes a noise texture that creates random directional noise.
     * @paramLabel cellularNoiseWithFrequency
     * @paramLabel name
     * @paramLabel textureDimensions
     * @paramLabel channelEncoding
     */
    constructor(cellularNoiseWithFrequency: Swift.Float, name: Swift.String, textureDimensions: Swift.SIMD2<Swift.Int32>, channelEncoding: ModelIO.MDLTextureChannelEncoding);
    /**
     * Initializes a noise texture that creates random directional noise.
     */
    constructor();
    /**
     * Initializes a noise texture that creates random directional noise.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Initializes a noise texture that creates random directional noise.
     * @paramLabel named
     * @paramLabel bundle
     */
    constructor(named: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a noise texture that creates random directional noise.
     * @paramLabel named
     * @paramLabel assetResolver
     */
    constructor(named: Swift.String, assetResolver: ModelIO.MDLAssetResolver);
    /**
     * Initializes a noise texture that creates random directional noise.
     * @paramLabel cubeWithImagesNamed
     */
    constructor(cubeWithImagesNamed: Swift.String[]);
    /**
     * Initializes a noise texture that creates random directional noise.
     * @paramLabel cubeWithImagesNamed
     * @paramLabel bundle
     */
    constructor(cubeWithImagesNamed: Swift.String[], bundle: Foundation.Bundle);
    /**
     * Initializes a noise texture that creates random directional noise.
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