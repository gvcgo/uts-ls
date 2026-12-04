import * as ObjectiveC from 'ObjectiveC';
import * as CoreVideo from 'CoreVideo';
import * as Foundation from 'Foundation';
import * as ImageIO from 'ImageIO';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreImage from 'CoreImage';
import * as Swift from 'Swift';

export class CIRAWFilter extends CoreImage.CIFilter{
    static supportedCameraModels: Swift.String[]
    supportedDecoderVersions: CoreImage.CIRAWDecoderVersion[]
    nativeSize: CoreFoundation.CGSize
    properties: 
    orientation: ImageIO.CGImagePropertyOrientation
    isDraftModeEnabled: Swift.Bool
    decoderVersion: CoreImage.CIRAWDecoderVersion
    scaleFactor: Swift.Float
    exposure: Swift.Float
    baselineExposure: Swift.Float
    shadowBias: Swift.Float
    boostAmount: Swift.Float
    boostShadowAmount: Swift.Float
    isGamutMappingEnabled: Swift.Bool
    isLensCorrectionSupported: Swift.Bool
    isLensCorrectionEnabled: Swift.Bool
    isLuminanceNoiseReductionSupported: Swift.Bool
    luminanceNoiseReductionAmount: Swift.Float
    isColorNoiseReductionSupported: Swift.Bool
    colorNoiseReductionAmount: Swift.Float
    isSharpnessSupported: Swift.Bool
    sharpnessAmount: Swift.Float
    isContrastSupported: Swift.Bool
    contrastAmount: Swift.Float
    isDetailSupported: Swift.Bool
    detailAmount: Swift.Float
    isMoireReductionSupported: Swift.Bool
    moireReductionAmount: Swift.Float
    isLocalToneMapSupported: Swift.Bool
    localToneMapAmount: Swift.Float
    extendedDynamicRangeAmount: Swift.Float
    neutralChromaticity: CoreFoundation.CGPoint
    neutralLocation: CoreFoundation.CGPoint
    neutralTemperature: Swift.Float
    neutralTint: Swift.Float
    linearSpaceFilter: CoreImage.CIFilter
    previewImage: CoreImage.CIImage
    portraitEffectsMatte: CoreImage.CIImage
    semanticSegmentationSkinMatte: CoreImage.CIImage
    semanticSegmentationHairMatte: CoreImage.CIImage
    semanticSegmentationGlassesMatte: CoreImage.CIImage
    semanticSegmentationSkyMatte: CoreImage.CIImage
    semanticSegmentationTeethMatte: CoreImage.CIImage
    /**
     * @paramLabel imageURL
     */
    constructor(imageURL: Foundation.URL);
    /**
     * @paramLabel imageData
     * @paramLabel identifierHint
     */
    constructor(imageData: Foundation.Data, identifierHint: Swift.String);
    /**
     * @paramLabel cvPixelBuffer
     * @paramLabel properties
     */
    constructor(cvPixelBuffer: CoreVideo.CVBuffer, properties: );
    constructor();
}