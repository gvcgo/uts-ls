import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';
import * as ImageIO from 'ImageIO';
import * as AVFoundation from 'AVFoundation';

/**
 * An auxiliary image used to separate foreground from background with high resolution.
 */
export class AVPortraitEffectsMatte extends ObjectiveC.NSObject{
    /**
     * Initializes a portrait effects matte instance from auxiliary image information in an image file.
     * @paramLabel fromDictionaryRepresentation
     */
    constructor(fromDictionaryRepresentation: );
    /**
     * Returns a derivative portrait effects matte after applying the specified EXIF orientation.
     * @paramLabel _
     */
    applyingExifOrientation(param1: ImageIO.CGImagePropertyOrientation): AVPortraitEffectsMatte;
    /**
     * Returns a portrait effects matte by wrapping the replacement pixel buffer.
     * @paramLabel with
     */
    replacingPortraitEffectsMatte(_with: CoreVideo.CVBuffer): AVPortraitEffectsMatte;
    /**
     * A dictionary of primitive map information used for writing an image file with a portrait effects matte.
     * @paramLabel forAuxiliaryDataType
     */
    dictionaryRepresentation(forAuxiliaryDataType: Swift.AutoreleasingUnsafeMutablePointer): ;
    /**
     * The pixel format type of this portrait effects matte's internal image.
     */
    pixelFormatType: Swift.UInt32
    /**
     * The portrait effects matte's internal image, formatted as a pixel buffer.
     */
    mattingImage: CoreVideo.CVBuffer
}