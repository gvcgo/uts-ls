import * as CoreVideo from 'CoreVideo';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as Accelerate from 'Accelerate';

/**
 * A description of a conversion from one image format to another.
 */
export class vImageConverter{
    /**
     * Returns a list of vImage source buffer types, specifying the order of planes.
     * @paramLabel colorSpace
     */
    sourceBuffers(colorSpace: CoreGraphics.CGColorSpace): Accelerate.vImage.BufferType[];
    /**
     * Returns a list of vImage destination buffer types, specifying the order of planes.
     * @paramLabel colorSpace
     */
    destinationBuffers(colorSpace: CoreGraphics.CGColorSpace): Accelerate.vImage.BufferType[];
    /**
     * The number of source buffers written to by the converter.
     */
    sourceBufferCount: Swift.Int
    /**
     * The number of destination buffers written to by the converter.
     */
    destinationBufferCount: Swift.Int
    /**
     * Determines whether a converter is capable of operating in place.
     * @paramLabel source
     * @paramLabel destination
     * @paramLabel flags
     */
    mustOperateOutOfPlace(source: Accelerate.vImage_Buffer, destination: Accelerate.vImage_Buffer, flags: Accelerate.vImage.Options): Swift.Bool;
    /**
     * Creates a vImage converter that converts a Core Graphics-formatted image to a Core Video-formatted image.
     * @paramLabel sourceFormat
     * @paramLabel destinationFormat
     * @paramLabel flags
     */
    static make(sourceFormat: Accelerate.vImage_CGImageFormat, destinationFormat: Accelerate.vImage_CGImageFormat, flags: Accelerate.vImage.Options): Accelerate.vImageConverter;
    /**
     * Creates a vImage converter that converts a Core Graphics-formatted image to a Core Video-formatted image.
     * @paramLabel sourceFormat
     * @paramLabel destinationFormat
     * @paramLabel flags
     */
    static make(sourceFormat: Accelerate.vImage_CGImageFormat, destinationFormat: Accelerate.vImageCVImageFormat, flags: Accelerate.vImage.Options): Accelerate.vImageConverter;
    /**
     * Creates a vImage converter that converts a Core Graphics-formatted image to a Core Video-formatted image.
     * @paramLabel sourceFormat
     * @paramLabel destinationFormat
     * @paramLabel flags
     */
    static make(sourceFormat: Accelerate.vImageCVImageFormat, destinationFormat: Accelerate.vImage_CGImageFormat, flags: Accelerate.vImage.Options): Accelerate.vImageConverter;
    /**
     * Converts the pixels in a vImage buffer to another format.
     * @paramLabel source
     * @paramLabel destination
     * @paramLabel flags
     */
    convert(source: Accelerate.vImage_Buffer, destination: Accelerate.vImage_Buffer, flags: Accelerate.vImage.Options): void;
    /**
     * Converts the pixels in a vImage buffer to another format.
     * @paramLabel from
     * @paramLabel to
     */
    convert<Src, Dest>(from: Accelerate.vImage.PixelBuffer<Src>, to: Accelerate.vImage.PixelBuffer<Dest>): void;
    /**
     * Converts the pixels in a vImage buffer to another format.
     * @paramLabel from
     * @paramLabel to
     */
    convert<F1, F2>(from: Accelerate.vImage.PixelBuffer<F1>[], to: Accelerate.vImage.PixelBuffer<F2>[]): void;
    /**
     * Creates a vImage converter that converts a Core Graphics-formatted image to a Core Video-formatted image.
     * @paramLabel sourceFormat
     * @paramLabel destinationFormat
     * @paramLabel colorConversionInfo
     */
    static make(sourceFormat: Accelerate.vImage_CGImageFormat, destinationFormat: Accelerate.vImage_CGImageFormat, colorConversionInfo: CoreGraphics.CGColorConversionInfo): Accelerate.vImageConverter;
    /**
     * @paramLabel referencing
     */
    makeCVToCGPixelBuffers(referencing: CoreVideo.CVBuffer): Accelerate.vImage.PixelBuffer<Accelerate.vImage.DynamicPixelFormat>[];
    /**
     * @paramLabel referencing
     */
    makeCGToCVPixelBuffers(referencing: CoreVideo.CVBuffer): Accelerate.vImage.PixelBuffer<Accelerate.vImage.DynamicPixelFormat>[];
}