export * from "./Code"

import * as Swift from 'Swift';
import * as GLKit from 'GLKit';
import * as Foundation from 'Foundation';

export class GLKTextureLoaderError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static fileOrURLNotFound: GLKit.GLKTextureLoaderError.Code
    static invalidNSData: GLKit.GLKTextureLoaderError.Code
    static invalidCGImage: GLKit.GLKTextureLoaderError.Code
    static unknownPathType: GLKit.GLKTextureLoaderError.Code
    static unknownFileType: GLKit.GLKTextureLoaderError.Code
    static pvrAtlasUnsupported: GLKit.GLKTextureLoaderError.Code
    static cubeMapInvalidNumFiles: GLKit.GLKTextureLoaderError.Code
    static compressedTextureUpload: GLKit.GLKTextureLoaderError.Code
    static uncompressedTextureUpload: GLKit.GLKTextureLoaderError.Code
    static unsupportedCubeMapDimensions: GLKit.GLKTextureLoaderError.Code
    static unsupportedBitDepth: GLKit.GLKTextureLoaderError.Code
    static unsupportedPVRFormat: GLKit.GLKTextureLoaderError.Code
    static dataPreprocessingFailure: GLKit.GLKTextureLoaderError.Code
    static mipmapUnsupported: GLKit.GLKTextureLoaderError.Code
    static unsupportedOrientation: GLKit.GLKTextureLoaderError.Code
    static reorientationFailure: GLKit.GLKTextureLoaderError.Code
    static alphaPremultiplicationFailure: GLKit.GLKTextureLoaderError.Code
    static invalidEAGLContext: GLKit.GLKTextureLoaderError.Code
    static incompatibleFormatSRGB: GLKit.GLKTextureLoaderError.Code
    static unsupportedTextureTarget: GLKit.GLKTextureLoaderError.Code
}