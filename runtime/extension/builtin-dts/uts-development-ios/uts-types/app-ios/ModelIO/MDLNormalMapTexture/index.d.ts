import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A generator of texel data that computes a normal map from a supplied texture.
 */
export class MDLNormalMapTexture extends ModelIO.MDLTexture{
    /**
     * Initializes a normal map to be generated from the specified texture.
     * @paramLabel byGeneratingNormalMapWith
     * @paramLabel name
     * @paramLabel smoothness
     * @paramLabel contrast
     */
    constructor(byGeneratingNormalMapWith: ModelIO.MDLTexture, name: Swift.String, smoothness: Swift.Float, contrast: Swift.Float);
    /**
     * Initializes a normal map to be generated from the specified texture.
     */
    constructor();
    /**
     * Initializes a normal map to be generated from the specified texture.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Initializes a normal map to be generated from the specified texture.
     * @paramLabel named
     * @paramLabel bundle
     */
    constructor(named: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a normal map to be generated from the specified texture.
     * @paramLabel named
     * @paramLabel assetResolver
     */
    constructor(named: Swift.String, assetResolver: ModelIO.MDLAssetResolver);
    /**
     * Initializes a normal map to be generated from the specified texture.
     * @paramLabel cubeWithImagesNamed
     */
    constructor(cubeWithImagesNamed: Swift.String[]);
    /**
     * Initializes a normal map to be generated from the specified texture.
     * @paramLabel cubeWithImagesNamed
     * @paramLabel bundle
     */
    constructor(cubeWithImagesNamed: Swift.String[], bundle: Foundation.Bundle);
    /**
     * Initializes a normal map to be generated from the specified texture.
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