import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as ModelIO from 'ModelIO';

/**
 * A lightweight reference to a URL from which to load texture data.
 */
export class MDLURLTexture extends ModelIO.MDLTexture{
    /**
     * Initializes a texture that loads its texel data from a file at the specified URL.
     * @paramLabel url
     * @paramLabel name
     */
    constructor(url: Foundation.URL, name: Swift.String);
    /**
     * The URL from which to load texture data.
     */
    url: Foundation.URL
    /**
     * Initializes a texture that loads its texel data from a file at the specified URL.
     */
    constructor();
    /**
     * Initializes a texture that loads its texel data from a file at the specified URL.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Initializes a texture that loads its texel data from a file at the specified URL.
     * @paramLabel named
     * @paramLabel bundle
     */
    constructor(named: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a texture that loads its texel data from a file at the specified URL.
     * @paramLabel named
     * @paramLabel assetResolver
     */
    constructor(named: Swift.String, assetResolver: ModelIO.MDLAssetResolver);
    /**
     * Initializes a texture that loads its texel data from a file at the specified URL.
     * @paramLabel cubeWithImagesNamed
     */
    constructor(cubeWithImagesNamed: Swift.String[]);
    /**
     * Initializes a texture that loads its texel data from a file at the specified URL.
     * @paramLabel cubeWithImagesNamed
     * @paramLabel bundle
     */
    constructor(cubeWithImagesNamed: Swift.String[], bundle: Foundation.Bundle);
    /**
     * Initializes a texture that loads its texel data from a file at the specified URL.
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