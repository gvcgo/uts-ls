export * from "./ChromaSiting"
export * from "./Format"

import * as CoreVideo from 'CoreVideo';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as Accelerate from 'Accelerate';

/**
 * A mutable description of image encoding in a Core Video pixel buffer.
 */
export class vImageCVImageFormat{
    /**
     * Creates the description of an RGB image encoding in a Core Video pixel buffer from the specified properties.
     * @paramLabel format
     * @paramLabel colorSpace
     * @paramLabel alphaIsOpaqueHint
     */
    static make(format: Accelerate.vImageCVImageFormat.Format, colorSpace: CoreGraphics.CGColorSpace, alphaIsOpaqueHint: Swift.Bool): Accelerate.vImageCVImageFormat;
    /**
     * Creates the description of an RGB image encoding in a Core Video pixel buffer from the specified properties.
     * @paramLabel format
     * @paramLabel matrix
     * @paramLabel chromaSiting
     * @paramLabel colorSpace
     * @paramLabel alphaIsOpaqueHint
     */
    static make(format: Accelerate.vImageCVImageFormat.Format, matrix: Accelerate.vImage_ARGBToYpCbCrMatrix, chromaSiting: Accelerate.vImageCVImageFormat.ChromaSiting, colorSpace: CoreGraphics.CGColorSpace, alphaIsOpaqueHint: Swift.Bool): Accelerate.vImageCVImageFormat;
    /**
     * Creates the description of an RGB image encoding in a Core Video pixel buffer from the specified properties.
     * @paramLabel buffer
     */
    static make(buffer: CoreVideo.CVBuffer): Accelerate.vImageCVImageFormat;
    /**
     * The alpha hint of the Core Video image format.
     */
    alphaIsOpaqueHint: Swift.Bool
    /**
     * The number of channels, including alpha, for the Core Video image format.
     */
    channelCount: Swift.UInt32
    /**
     * The channels of the Core Video image format.
     */
    channels: Accelerate.vImage.BufferType[]
    /**
     * Returns the range and clamp limits for a specified channel in a Core Video image format.
     * @paramLabel bufferType
     */
    channelDescription(bufferType: Accelerate.vImage.BufferType): Accelerate.vImageChannelDescription;
    /**
     * The chrominance siting of the Core Video image format.
     */
    chromaSiting: Accelerate.vImageCVImageFormat.ChromaSiting
    /**
     * The color space of the Core Video image format.
     */
    colorSpace: CoreGraphics.CGColorSpace
    /**
     * The four-character code that encodes the pixel format of the Core Video image format.
     */
    formatCode: Swift.UInt32
}