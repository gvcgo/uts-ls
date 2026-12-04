export * from "./MatteType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';
import * as ImageIO from 'ImageIO';
import * as CoreFoundation from 'CoreFoundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that wraps a matting image for a particular semantic segmentation.
 */
export class AVSemanticSegmentationMatte extends ObjectiveC.NSObject{
    /**
     * Returns a new semantic segmentation matte instance from auxiliary image information in an image file.
     * @paramLabel fromImageSourceAuxiliaryDataType
     * @paramLabel dictionaryRepresentation
     */
    constructor(fromImageSourceAuxiliaryDataType: CoreFoundation.CFString, dictionaryRepresentation: );
    /**
     * The semantic segmentation matte image type.
     */
    matteType: AVFoundation.AVSemanticSegmentationMatte.MatteType
    /**
     * Returns a new semantic segmentation matte instance with the specified Exif orientation applied.
     * @paramLabel _
     */
    applyingExifOrientation(param1: ImageIO.CGImagePropertyOrientation): AVSemanticSegmentationMatte;
    /**
     * Returns a semantic segmentation matte instance that wraps the replacement pixel buffer.
     * @paramLabel with
     */
    replacingSemanticSegmentationMatte(_with: CoreVideo.CVBuffer): AVSemanticSegmentationMatte;
    /**
     * Returns a dictionary of primitive map information to use when writing an image file with a semantic segmentation matte.
     * @paramLabel forAuxiliaryDataType
     */
    dictionaryRepresentation(forAuxiliaryDataType: Swift.AutoreleasingUnsafeMutablePointer): ;
    /**
     * The pixel format type for this object’s internal matting image.
     */
    pixelFormatType: Swift.UInt32
    /**
     * The semantic segmentation matte’s internal image.
     */
    mattingImage: CoreVideo.CVBuffer
}