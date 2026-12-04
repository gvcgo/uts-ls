import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

export class CIRAWFilterOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key for allowing draft mode. The associated value is a Boolean value packaged as an 
 object.  It’s best not to use draft mode if the image needs to be drawn without draft mode at a later time, because changing the value from 
 to 
 is an expensive operation. If the optional scale factor is smaller than a certain value, additionally setting draft mode can improve image decoding speed without any perceivable loss of quality. However, turning on draft mode does not have any effect if the scale factor is not below this threshold.
     */
    static allowDraftMode: CoreImage.CIRAWFilterOption
    /**
     * A key for the version number of the method to be used for decoding. A newly initialized object defaults to the newest available decoder version for the given image type. You can request an alternative, older version to maintain compatibility with older releases. Must be one of the values listed for the 
 key, otherwise a 
 output image is generated. The associated value must be an 
 object that specifies an integer value in range of 
 to the current decoder version. When you request a specific version of the decoder, Core Image produces an image that is 
 the same across different versions of the operating system. Core Image, however, does not guarantee that  the same bits are produced across different versions of the operating system. That’s because the rounding behavior of floating-point arithmetic can vary due to differences in compilers or hardware. Note that this option has no effect if the image used for initialization is not RAW.
     */
    static decoderVersion: CoreImage.CIRAWFilterOption
    /**
     * A key for the supported decoder versions. The associated value is  an 
 object that contains all supported decoder versions for the given image type, sorted in increasingly newer order. Each entry is an 
 object that contains key-value pairs. All entries represent a valid version identifier that can be passed as the 
 value for the key 
. Version values are read-only; attempting to set this value raises an exception. Currently, the only defined key is 
 which has as its value an 
 that uniquely describing a given decoder version. This string might not be suitable for user interface display.. 
     */
    static supportedDecoderVersions: CoreImage.CIRAWFilterOption
    /**
     * A key for an 
 object containing a float that expresses the amount of baseline exposure applied to an image.
     */
    static baselineExposure: CoreImage.CIRAWFilterOption
    /**
     * A key for the amount of boost to apply to an image. The associated value is a floating-point value packaged as an 
 object. The value must be in the range of 
. A value of 
 indicates no boost, that is, a linear response. The default value is 
, which indicates full boost.
     */
    static boostAmount: CoreImage.CIRAWFilterOption
    /**
     * A key for the amount to boost the shadow areas of the image. The associated value must be an 
 object that specifies floating-point value. The value has no effect if the image used for initialization is not RAW.
     */
    static boostShadowAmount: CoreImage.CIRAWFilterOption
    /**
     * A key for an 
 object containing a Boolean value that determines whether or not to disable gamut mapping.
     */
    static disableGamutMap: CoreImage.CIRAWFilterOption
    /**
     * The x value of the chromaticity.  The associated value is a floating-point value packaged as an 
 object.  You can query this value to get the current x value for neutral x, y.
     */
    static neutralChromaticityX: CoreImage.CIRAWFilterOption
    /**
     * The y value of the chromaticity.  The associated value is a floating-point value packaged as an 
 object.  You can query this value to get the current y value for neutral x, y.
     */
    static neutralChromaticityY: CoreImage.CIRAWFilterOption
    /**
     * A key for neutral temperature. The associated value is a floating-point value packaged as an 
 object. You can query this value to get the current temperature value.
     */
    static neutralTemperature: CoreImage.CIRAWFilterOption
    /**
     * A key for the neutral tint. The associated value is a floating-point value packaged as an 
 object. Use this key to set or fetch the temperature and tint values.  You can query this value to get the current tint value.
     */
    static neutralTint: CoreImage.CIRAWFilterOption
    /**
     * A key for the neutral position. Use this key to set the location in geometric coordinates of the unrotated output image that should be used as neutral. You cannot query this value; it is undefined for reading. The associated value is a two-element 
 object that specifies the location (
, 
). 
     */
    static neutralLocation: CoreImage.CIRAWFilterOption
    /**
     * A key for the scale factor. The associated value is a floating-point value packaged as an 
 object that specifies the desired scale factor at which the image will be drawn. Setting this value can greatly improve the drawing performance. A value of 
 is the identity. In some cases, if you change the scale factor and enable draft mode, performance can decrease. See 
.
     */
    static scaleFactor: CoreImage.CIRAWFilterOption
    /**
     * A key for specifying whether to ignore the image orientation. The associated value is a Boolean value packaged as an 
 object.  The default value is 
. An image is usually loaded in its proper orientation, as long as the associated metadata records its orientation. For special purposes you might want to load the image in its physical orientation. The exact meaning of "physical orientation” is dependent on the specific image.
     */
    static ignoreImageOrientation: CoreImage.CIRAWFilterOption
    /**
     * A key for the image orientation. The associated value is an integer value packaged as an 
 object. Valid values are in range 
 and follow the EXIF specification. The value is disregarded when the 
 flag is set. You can change the orientation of the image by overriding this value. By changing this value you can rotate an image in 90-degree increments.
     */
    static imageOrientation: CoreImage.CIRAWFilterOption
    /**
     * A key for the sharpening state. The associated value must be an 
 object that specifies a 
 value (
 or 
). The default is 
. This option has no effect if the image used for initialization is not RAW.
     */
    static enableSharpening: CoreImage.CIRAWFilterOption
    /**
     * A key for progressive chromatic noise tracking (based on ISO and exposure time). The associated value must be an 
 object that specifies a 
 value (
 or 
). The default is 
. This option has no effect if the image used for initialization is not RAW.
     */
    static enableChromaticNoiseTracking: CoreImage.CIRAWFilterOption
    /**
     * A key for the amount to reduce noise in the image. The associated value must be an 
 object that specifies a floating-point value between 
 and 
. The value has no effect if the image used for initialization is not RAW.
     */
    static noiseReductionAmount: CoreImage.CIRAWFilterOption
    /**
     * A key for an 
 object containing a double that expresses the amount of moiré reduction applied to an image.
     */
    static moireAmount: CoreImage.CIRAWFilterOption
    /**
     * A key for whether to automatically correct for image distortion from known lenses.
     */
    static enableVendorLensCorrection: CoreImage.CIRAWFilterOption
    /**
     * A key for the amount of noise reduction to apply to luminance data in the image.
     */
    static luminanceNoiseReductionAmount: CoreImage.CIRAWFilterOption
    /**
     * A key for the amount of noise reduction to apply to color data in the image.
     */
    static colorNoiseReductionAmount: CoreImage.CIRAWFilterOption
    /**
     * A key for the amount of sharpness enhancement to apply during noise reduction.
     */
    static noiseReductionSharpnessAmount: CoreImage.CIRAWFilterOption
    /**
     * A key for the amount of contrast enhancement to apply during noise reduction.
     */
    static noiseReductionContrastAmount: CoreImage.CIRAWFilterOption
    /**
     * A key for the amount of detail enhancement to apply during noise reduction.
     */
    static noiseReductionDetailAmount: CoreImage.CIRAWFilterOption
    static ciInputEnableEDRModeKey: CoreImage.CIRAWFilterOption
    static ciInputLocalToneMapAmountKey: CoreImage.CIRAWFilterOption
    /**
     * A key for the filter to apply to the image while it is temporarily in a linear color space as part of  RAW image processing. The associated value must be a 
 object.
     */
    static linearSpaceFilter: CoreImage.CIRAWFilterOption
    /**
     * A key for the full native size of the original, non-transformed RAW image. The associated value is a 
 object whose X and Y values are the image’s width and height. This key is read-only.
     */
    static outputNativeSize: CoreImage.CIRAWFilterOption
    /**
     * A key for the set of input keys available for use. The associated value is an 
 object containing the set of input keys which may be used to affect the output image. (Depending on the input image type and the decoder version, some input keys may be unavailable.) This key is read-only.
     */
    static activeKeys: CoreImage.CIRAWFilterOption
    static propertiesKey: CoreImage.CIRAWFilterOption
}