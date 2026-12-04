import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A source of texel data to be used in rendering material surface appearances. 
 */
export class MDLTexture extends ObjectiveC.NSObject{
    /**
     * Initializes a texture object with the specified image data and properties.
     */
    constructor();
    /**
     * Initializes a texture object with the specified image data and properties.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Initializes a texture object with the specified image data and properties.
     * @paramLabel named
     * @paramLabel bundle
     */
    constructor(named: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a texture object with the specified image data and properties.
     * @paramLabel named
     * @paramLabel assetResolver
     */
    constructor(named: Swift.String, assetResolver: ModelIO.MDLAssetResolver);
    /**
     * Initializes a texture object with the specified image data and properties.
     * @paramLabel cubeWithImagesNamed
     */
    constructor(cubeWithImagesNamed: Swift.String[]);
    /**
     * Initializes a texture object with the specified image data and properties.
     * @paramLabel cubeWithImagesNamed
     * @paramLabel bundle
     */
    constructor(cubeWithImagesNamed: Swift.String[], bundle: Foundation.Bundle);
    /**
     * Generates an irradiance texture from the specified reflectance cube texture, assuming a surface of the specified roughness.
     * @paramLabel with
     * @paramLabel name
     * @paramLabel dimensions
     */
    static irradianceTextureCube(_with: ModelIO.MDLTexture, name: Swift.String, dimensions: Swift.SIMD2<Swift.Int32>): MDLTexture;
    /**
     * Generates an irradiance texture from the specified reflectance cube texture, assuming a surface of the specified roughness.
     * @paramLabel with
     * @paramLabel name
     * @paramLabel dimensions
     * @paramLabel roughness
     */
    static irradianceTextureCube(_with: ModelIO.MDLTexture, name: Swift.String, dimensions: Swift.SIMD2<Swift.Int32>, roughness: Swift.Float): MDLTexture;
    /**
     * Initializes a texture object with the specified image data and properties.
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
    /**
     * Exports the texture data to an image file at the specified URL, of the specified type.
     * @paramLabel to
     */
    write(to: Foundation.URL): Swift.Bool;
    /**
     * Exports the texture data to an image file at the specified URL, of the specified type.
     * @paramLabel to
     * @paramLabel level
     */
    write(to: Foundation.URL, level: Swift.Int): Swift.Bool;
    /**
     * Exports the texture data to an image file at the specified URL, of the specified type.
     * @paramLabel to
     * @paramLabel type
     */
    write(to: Foundation.URL, type: CoreFoundation.CFString): Swift.Bool;
    /**
     * Exports the texture data to an image file at the specified URL, of the specified type.
     * @paramLabel to
     * @paramLabel type
     * @paramLabel level
     */
    write(to: Foundation.URL, type: CoreFoundation.CFString, level: Swift.Int): Swift.Bool;
    /**
     * Exports the texture data as a CoreGraphics image.
     */
    imageFromTexture(): Swift.Unmanaged<CoreGraphics.CGImage>;
    /**
     * Exports the texture data as a CoreGraphics image.
     * @paramLabel atLevel
     */
    imageFromTexture(atLevel: Swift.Int): Swift.Unmanaged<CoreGraphics.CGImage>;
    /**
     * Returns the texture’s image data for the specified mipmap level, organized such that its first pixel represents the top-left corner of the image.
     */
    texelDataWithTopLeftOrigin(): Foundation.Data;
    /**
     * Returns the texture’s image data for the specified mipmap level, organized such that its first pixel represents the bottom-left corner of the image.
     */
    texelDataWithBottomLeftOrigin(): Foundation.Data;
    /**
     * Returns the texture’s image data for the specified mipmap level, organized such that its first pixel represents the top-left corner of the image.
     * @paramLabel atMipLevel
     * @paramLabel create
     */
    texelDataWithTopLeftOrigin(atMipLevel: Swift.Int, create: Swift.Bool): Foundation.Data;
    /**
     * Returns the texture’s image data for the specified mipmap level, organized such that its first pixel represents the bottom-left corner of the image.
     * @paramLabel atMipLevel
     * @paramLabel create
     */
    texelDataWithBottomLeftOrigin(atMipLevel: Swift.Int, create: Swift.Bool): Foundation.Data;
    /**
     * The width and height, in texels, of the texture image.
     */
    dimensions: Swift.SIMD2<Swift.Int32>
    /**
     * The number of bytes between the first texel in a row of image data and the first texel in the next row.
     */
    rowStride: Swift.Int
    /**
     * The number of channels per texel.
     */
    channelCount: Swift.Int
    /**
     * The number of mipmap levels contained in the texture image data.
     */
    mipLevelCount: Swift.Int
    /**
     * The data format for each channel value per texel.
     */
    channelEncoding: ModelIO.MDLTextureChannelEncoding
    /**
     * A Boolean value that indicates whether the texture is a cube textures.
     */
    isCube: Swift.Bool
    hasAlphaValues: Swift.Bool
}