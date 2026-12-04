/**
 * The compression codecs that Metal supports for input/output handles.
 */
export enum MTLIOCompressionMethod{
    zlib,
    lzfse,
    lz4,
    lzma,
    lzBitmap,
}