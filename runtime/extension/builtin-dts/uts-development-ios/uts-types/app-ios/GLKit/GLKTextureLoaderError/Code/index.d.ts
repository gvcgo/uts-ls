export namespace GLKTextureLoaderError{
    /**
     * Values to be returned in an 
 when a texture loader encounters an error.
     */
    export enum Code{
        fileOrURLNotFound,
        invalidNSData,
        invalidCGImage,
        unknownPathType,
        unknownFileType,
        pvrAtlasUnsupported,
        cubeMapInvalidNumFiles,
        compressedTextureUpload,
        uncompressedTextureUpload,
        unsupportedCubeMapDimensions,
        unsupportedBitDepth,
        unsupportedPVRFormat,
        dataPreprocessingFailure,
        mipmapUnsupported,
        unsupportedOrientation,
        reorientationFailure,
        alphaPremultiplicationFailure,
        invalidEAGLContext,
        incompatibleFormatSRGB,
        unsupportedTextureTarget,
    }
}