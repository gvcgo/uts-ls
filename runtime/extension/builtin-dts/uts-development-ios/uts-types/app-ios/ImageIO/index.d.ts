export * from "./CGMutableImageMetadata"
export * from "./CGImageSourceStatus"
export * from "./CGImageSource"
export * from "./CGImagePropertyTGACompression"
export * from "./CGImagePropertyOrientation"
export * from "./CGImageMetadataType"
export * from "./CGImageMetadataTag"
export * from "./CGImageMetadataErrors"
export * from "./CGImageMetadata"
export * from "./CGImageDestination"
export * from "./CGImageAnimationStatus"

import * as ImageIO from 'ImageIO';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGAnimateImageAtURLWithBlock(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFDictionary, param3: (param0: [Swift.Int, CoreGraphics.CGImage, Swift.UnsafeMutablePointer<Swift.Bool>])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGAnimateImageDataWithBlock(param1: CoreFoundation.CFData, param2: CoreFoundation.CFDictionary, param3: (param0: [Swift.Int, CoreGraphics.CGImage, Swift.UnsafeMutablePointer<Swift.Bool>])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageDestinationAddAuxiliaryDataInfo(param1: ImageIO.CGImageDestination, param2: CoreFoundation.CFString, param3: CoreFoundation.CFDictionary): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageDestinationAddImage(param1: ImageIO.CGImageDestination, param2: CoreGraphics.CGImage, param3: CoreFoundation.CFDictionary): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageDestinationAddImageAndMetadata(param1: ImageIO.CGImageDestination, param2: CoreGraphics.CGImage, param3: ImageIO.CGImageMetadata, param4: CoreFoundation.CFDictionary): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageDestinationAddImageFromSource(param1: ImageIO.CGImageDestination, param2: ImageIO.CGImageSource, param3: Swift.Int, param4: CoreFoundation.CFDictionary): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageDestinationCopyImageSource(param1: ImageIO.CGImageDestination, param2: ImageIO.CGImageSource, param3: CoreFoundation.CFDictionary, param4: Swift.UnsafeMutablePointer): Swift.Bool;
export function CGImageDestinationCopyTypeIdentifiers(): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageDestinationCreateWithData(param1: CoreFoundation.CFMutableData, param2: CoreFoundation.CFString, param3: Swift.Int, param4: CoreFoundation.CFDictionary): ImageIO.CGImageDestination;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageDestinationCreateWithDataConsumer(param1: CoreGraphics.CGDataConsumer, param2: CoreFoundation.CFString, param3: Swift.Int, param4: CoreFoundation.CFDictionary): ImageIO.CGImageDestination;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageDestinationCreateWithURL(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString, param3: Swift.Int, param4: CoreFoundation.CFDictionary): ImageIO.CGImageDestination;
/**
 * @paramLabel _
 */
export function CGImageDestinationFinalize(param1: ImageIO.CGImageDestination): Swift.Bool;
export function CGImageDestinationGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageDestinationSetProperties(param1: ImageIO.CGImageDestination, param2: CoreFoundation.CFDictionary): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataCopyStringValueWithPath(param1: ImageIO.CGImageMetadata, param2: ImageIO.CGImageMetadataTag, param3: CoreFoundation.CFString): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataCopyTagMatchingImageProperty(param1: ImageIO.CGImageMetadata, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): ImageIO.CGImageMetadataTag;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataCopyTagWithPath(param1: ImageIO.CGImageMetadata, param2: ImageIO.CGImageMetadataTag, param3: CoreFoundation.CFString): ImageIO.CGImageMetadataTag;
/**
 * @paramLabel _
 */
export function CGImageMetadataCopyTags(param1: ImageIO.CGImageMetadata): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CGImageMetadataCreateFromXMPData(param1: CoreFoundation.CFData): ImageIO.CGImageMetadata;
export function CGImageMetadataCreateMutable(): ImageIO.CGMutableImageMetadata;
/**
 * @paramLabel _
 */
export function CGImageMetadataCreateMutableCopy(param1: ImageIO.CGImageMetadata): ImageIO.CGMutableImageMetadata;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataCreateXMPData(param1: ImageIO.CGImageMetadata, param2: CoreFoundation.CFDictionary): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataEnumerateTagsUsingBlock(param1: ImageIO.CGImageMetadata, param2: CoreFoundation.CFString, param3: CoreFoundation.CFDictionary, param4: (param0: [CoreFoundation.CFString, ImageIO.CGImageMetadataTag])=> Swift.Bool): void;
export function CGImageMetadataGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataRegisterNamespaceForPrefix(param1: ImageIO.CGMutableImageMetadata, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataRemoveTagWithPath(param1: ImageIO.CGMutableImageMetadata, param2: ImageIO.CGImageMetadataTag, param3: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataSetTagWithPath(param1: ImageIO.CGMutableImageMetadata, param2: ImageIO.CGImageMetadataTag, param3: CoreFoundation.CFString, param4: ImageIO.CGImageMetadataTag): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataSetValueMatchingImageProperty(param1: ImageIO.CGMutableImageMetadata, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: AnyObject): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataSetValueWithPath(param1: ImageIO.CGMutableImageMetadata, param2: ImageIO.CGImageMetadataTag, param3: CoreFoundation.CFString, param4: AnyObject): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGImageMetadataTagCopyName(param1: ImageIO.CGImageMetadataTag): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CGImageMetadataTagCopyNamespace(param1: ImageIO.CGImageMetadataTag): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CGImageMetadataTagCopyPrefix(param1: ImageIO.CGImageMetadataTag): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CGImageMetadataTagCopyQualifiers(param1: ImageIO.CGImageMetadataTag): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CGImageMetadataTagCopyValue(param1: ImageIO.CGImageMetadataTag): AnyObject;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageMetadataTagCreate(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: ImageIO.CGImageMetadataType, param5: AnyObject): ImageIO.CGImageMetadataTag;
/**
 * @paramLabel _
 */
export function CGImageMetadataTagGetType(param1: ImageIO.CGImageMetadataTag): ImageIO.CGImageMetadataType;
export function CGImageMetadataTagGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceCopyAuxiliaryDataInfoAtIndex(param1: ImageIO.CGImageSource, param2: Swift.Int, param3: CoreFoundation.CFString): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceCopyMetadataAtIndex(param1: ImageIO.CGImageSource, param2: Swift.Int, param3: CoreFoundation.CFDictionary): ImageIO.CGImageMetadata;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceCopyProperties(param1: ImageIO.CGImageSource, param2: CoreFoundation.CFDictionary): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceCopyPropertiesAtIndex(param1: ImageIO.CGImageSource, param2: Swift.Int, param3: CoreFoundation.CFDictionary): CoreFoundation.CFDictionary;
export function CGImageSourceCopyTypeIdentifiers(): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceCreateImageAtIndex(param1: ImageIO.CGImageSource, param2: Swift.Int, param3: CoreFoundation.CFDictionary): CoreGraphics.CGImage;
/**
 * @paramLabel _
 */
export function CGImageSourceCreateIncremental(param1: CoreFoundation.CFDictionary): ImageIO.CGImageSource;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceCreateThumbnailAtIndex(param1: ImageIO.CGImageSource, param2: Swift.Int, param3: CoreFoundation.CFDictionary): CoreGraphics.CGImage;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceCreateWithData(param1: CoreFoundation.CFData, param2: CoreFoundation.CFDictionary): ImageIO.CGImageSource;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceCreateWithDataProvider(param1: CoreGraphics.CGDataProvider, param2: CoreFoundation.CFDictionary): ImageIO.CGImageSource;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceCreateWithURL(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFDictionary): ImageIO.CGImageSource;
/**
 * @paramLabel _
 */
export function CGImageSourceGetCount(param1: ImageIO.CGImageSource): Swift.Int;
/**
 * @paramLabel _
 */
export function CGImageSourceGetPrimaryImageIndex(param1: ImageIO.CGImageSource): Swift.Int;
/**
 * @paramLabel _
 */
export function CGImageSourceGetStatus(param1: ImageIO.CGImageSource): ImageIO.CGImageSourceStatus;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceGetStatusAtIndex(param1: ImageIO.CGImageSource, param2: Swift.Int): ImageIO.CGImageSourceStatus;
/**
 * @paramLabel _
 */
export function CGImageSourceGetType(param1: ImageIO.CGImageSource): CoreFoundation.CFString;
export function CGImageSourceGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceRemoveCacheAtIndex(param1: ImageIO.CGImageSource, param2: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceUpdateData(param1: ImageIO.CGImageSource, param2: CoreFoundation.CFData, param3: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGImageSourceUpdateDataProvider(param1: ImageIO.CGImageSource, param2: CoreGraphics.CGDataProvider, param3: Swift.Bool): void;
export var kCFErrorDomainCGImageMetadata: CoreFoundation.CFString
export var kCGImageAnimationDelayTime: CoreFoundation.CFString
export var kCGImageAnimationLoopCount: CoreFoundation.CFString
export var kCGImageAnimationStartIndex: CoreFoundation.CFString
export var kCGImageAuxiliaryDataInfoData: CoreFoundation.CFString
export var kCGImageAuxiliaryDataInfoDataDescription: CoreFoundation.CFString
export var kCGImageAuxiliaryDataInfoMetadata: CoreFoundation.CFString
export var kCGImageAuxiliaryDataTypeDepth: CoreFoundation.CFString
export var kCGImageAuxiliaryDataTypeDisparity: CoreFoundation.CFString
export var kCGImageAuxiliaryDataTypeHDRGainMap: CoreFoundation.CFString
export var kCGImageAuxiliaryDataTypePortraitEffectsMatte: CoreFoundation.CFString
export var kCGImageAuxiliaryDataTypeSemanticSegmentationGlassesMatte: CoreFoundation.CFString
export var kCGImageAuxiliaryDataTypeSemanticSegmentationHairMatte: CoreFoundation.CFString
export var kCGImageAuxiliaryDataTypeSemanticSegmentationSkinMatte: CoreFoundation.CFString
export var kCGImageAuxiliaryDataTypeSemanticSegmentationSkyMatte: CoreFoundation.CFString
export var kCGImageAuxiliaryDataTypeSemanticSegmentationTeethMatte: CoreFoundation.CFString
export var kCGImageDestinationBackgroundColor: CoreFoundation.CFString
export var kCGImageDestinationDateTime: CoreFoundation.CFString
export var kCGImageDestinationEmbedThumbnail: CoreFoundation.CFString
export var kCGImageDestinationImageMaxPixelSize: CoreFoundation.CFString
export var kCGImageDestinationLossyCompressionQuality: CoreFoundation.CFString
export var kCGImageDestinationMergeMetadata: CoreFoundation.CFString
export var kCGImageDestinationMetadata: CoreFoundation.CFString
export var kCGImageDestinationOptimizeColorForSharing: CoreFoundation.CFString
export var kCGImageDestinationOrientation: CoreFoundation.CFString
export var kCGImageDestinationPreserveGainMap: CoreFoundation.CFString
export var kCGImageMetadataEnumerateRecursively: CoreFoundation.CFString
export var kCGImageMetadataNamespaceDublinCore: CoreFoundation.CFString
export var kCGImageMetadataNamespaceExif: CoreFoundation.CFString
export var kCGImageMetadataNamespaceExifAux: CoreFoundation.CFString
export var kCGImageMetadataNamespaceExifEX: CoreFoundation.CFString
export var kCGImageMetadataNamespaceIPTCCore: CoreFoundation.CFString
export var kCGImageMetadataNamespaceIPTCExtension: CoreFoundation.CFString
export var kCGImageMetadataNamespacePhotoshop: CoreFoundation.CFString
export var kCGImageMetadataNamespaceTIFF: CoreFoundation.CFString
export var kCGImageMetadataNamespaceXMPBasic: CoreFoundation.CFString
export var kCGImageMetadataNamespaceXMPRights: CoreFoundation.CFString
export var kCGImageMetadataPrefixDublinCore: CoreFoundation.CFString
export var kCGImageMetadataPrefixExif: CoreFoundation.CFString
export var kCGImageMetadataPrefixExifAux: CoreFoundation.CFString
export var kCGImageMetadataPrefixExifEX: CoreFoundation.CFString
export var kCGImageMetadataPrefixIPTCCore: CoreFoundation.CFString
export var kCGImageMetadataPrefixIPTCExtension: CoreFoundation.CFString
export var kCGImageMetadataPrefixPhotoshop: CoreFoundation.CFString
export var kCGImageMetadataPrefixTIFF: CoreFoundation.CFString
export var kCGImageMetadataPrefixXMPBasic: CoreFoundation.CFString
export var kCGImageMetadataPrefixXMPRights: CoreFoundation.CFString
export var kCGImageMetadataShouldExcludeGPS: CoreFoundation.CFString
export var kCGImageMetadataShouldExcludeXMP: CoreFoundation.CFString
export var kCGImageProperty8BIMDictionary: CoreFoundation.CFString
export var kCGImageProperty8BIMLayerNames: CoreFoundation.CFString
export var kCGImageProperty8BIMVersion: CoreFoundation.CFString
export var kCGImagePropertyAPNGCanvasPixelHeight: CoreFoundation.CFString
export var kCGImagePropertyAPNGCanvasPixelWidth: CoreFoundation.CFString
export var kCGImagePropertyAPNGDelayTime: CoreFoundation.CFString
export var kCGImagePropertyAPNGFrameInfoArray: CoreFoundation.CFString
export var kCGImagePropertyAPNGLoopCount: CoreFoundation.CFString
export var kCGImagePropertyAPNGUnclampedDelayTime: CoreFoundation.CFString
export var kCGImagePropertyAuxiliaryData: CoreFoundation.CFString
export var kCGImagePropertyAuxiliaryDataType: CoreFoundation.CFString
export var kCGImagePropertyBytesPerRow: CoreFoundation.CFString
export var kCGImagePropertyCIFFCameraSerialNumber: CoreFoundation.CFString
export var kCGImagePropertyCIFFContinuousDrive: CoreFoundation.CFString
export var kCGImagePropertyCIFFDescription: CoreFoundation.CFString
export var kCGImagePropertyCIFFDictionary: CoreFoundation.CFString
export var kCGImagePropertyCIFFFirmware: CoreFoundation.CFString
export var kCGImagePropertyCIFFFlashExposureComp: CoreFoundation.CFString
export var kCGImagePropertyCIFFFocusMode: CoreFoundation.CFString
export var kCGImagePropertyCIFFImageFileName: CoreFoundation.CFString
export var kCGImagePropertyCIFFImageName: CoreFoundation.CFString
export var kCGImagePropertyCIFFImageSerialNumber: CoreFoundation.CFString
export var kCGImagePropertyCIFFLensMaxMM: CoreFoundation.CFString
export var kCGImagePropertyCIFFLensMinMM: CoreFoundation.CFString
export var kCGImagePropertyCIFFLensModel: CoreFoundation.CFString
export var kCGImagePropertyCIFFMeasuredEV: CoreFoundation.CFString
export var kCGImagePropertyCIFFMeteringMode: CoreFoundation.CFString
export var kCGImagePropertyCIFFOwnerName: CoreFoundation.CFString
export var kCGImagePropertyCIFFRecordID: CoreFoundation.CFString
export var kCGImagePropertyCIFFReleaseMethod: CoreFoundation.CFString
export var kCGImagePropertyCIFFReleaseTiming: CoreFoundation.CFString
export var kCGImagePropertyCIFFSelfTimingTime: CoreFoundation.CFString
export var kCGImagePropertyCIFFShootingMode: CoreFoundation.CFString
export var kCGImagePropertyCIFFWhiteBalanceIndex: CoreFoundation.CFString
export var kCGImagePropertyColorModel: CoreFoundation.CFString
export var kCGImagePropertyColorModelCMYK: CoreFoundation.CFString
export var kCGImagePropertyColorModelGray: CoreFoundation.CFString
export var kCGImagePropertyColorModelLab: CoreFoundation.CFString
export var kCGImagePropertyColorModelRGB: CoreFoundation.CFString
export var kCGImagePropertyDNGActiveArea: CoreFoundation.CFString
export var kCGImagePropertyDNGAnalogBalance: CoreFoundation.CFString
export var kCGImagePropertyDNGAntiAliasStrength: CoreFoundation.CFString
export var kCGImagePropertyDNGAsShotICCProfile: CoreFoundation.CFString
export var kCGImagePropertyDNGAsShotNeutral: CoreFoundation.CFString
export var kCGImagePropertyDNGAsShotPreProfileMatrix: CoreFoundation.CFString
export var kCGImagePropertyDNGAsShotProfileName: CoreFoundation.CFString
export var kCGImagePropertyDNGAsShotWhiteXY: CoreFoundation.CFString
export var kCGImagePropertyDNGBackwardVersion: CoreFoundation.CFString
export var kCGImagePropertyDNGBaselineExposure: CoreFoundation.CFString
export var kCGImagePropertyDNGBaselineExposureOffset: CoreFoundation.CFString
export var kCGImagePropertyDNGBaselineNoise: CoreFoundation.CFString
export var kCGImagePropertyDNGBaselineSharpness: CoreFoundation.CFString
export var kCGImagePropertyDNGBayerGreenSplit: CoreFoundation.CFString
export var kCGImagePropertyDNGBestQualityScale: CoreFoundation.CFString
export var kCGImagePropertyDNGBlackLevel: CoreFoundation.CFString
export var kCGImagePropertyDNGBlackLevelDeltaH: CoreFoundation.CFString
export var kCGImagePropertyDNGBlackLevelDeltaV: CoreFoundation.CFString
export var kCGImagePropertyDNGBlackLevelRepeatDim: CoreFoundation.CFString
export var kCGImagePropertyDNGCFALayout: CoreFoundation.CFString
export var kCGImagePropertyDNGCFAPlaneColor: CoreFoundation.CFString
export var kCGImagePropertyDNGCalibrationIlluminant1: CoreFoundation.CFString
export var kCGImagePropertyDNGCalibrationIlluminant2: CoreFoundation.CFString
export var kCGImagePropertyDNGCameraCalibration1: CoreFoundation.CFString
export var kCGImagePropertyDNGCameraCalibration2: CoreFoundation.CFString
export var kCGImagePropertyDNGCameraCalibrationSignature: CoreFoundation.CFString
export var kCGImagePropertyDNGCameraSerialNumber: CoreFoundation.CFString
export var kCGImagePropertyDNGChromaBlurRadius: CoreFoundation.CFString
export var kCGImagePropertyDNGColorMatrix1: CoreFoundation.CFString
export var kCGImagePropertyDNGColorMatrix2: CoreFoundation.CFString
export var kCGImagePropertyDNGColorimetricReference: CoreFoundation.CFString
export var kCGImagePropertyDNGCurrentICCProfile: CoreFoundation.CFString
export var kCGImagePropertyDNGCurrentPreProfileMatrix: CoreFoundation.CFString
export var kCGImagePropertyDNGDefaultBlackRender: CoreFoundation.CFString
export var kCGImagePropertyDNGDefaultCropOrigin: CoreFoundation.CFString
export var kCGImagePropertyDNGDefaultCropSize: CoreFoundation.CFString
export var kCGImagePropertyDNGDefaultScale: CoreFoundation.CFString
export var kCGImagePropertyDNGDefaultUserCrop: CoreFoundation.CFString
export var kCGImagePropertyDNGDictionary: CoreFoundation.CFString
export var kCGImagePropertyDNGExtraCameraProfiles: CoreFoundation.CFString
export var kCGImagePropertyDNGFixVignetteRadial: CoreFoundation.CFString
export var kCGImagePropertyDNGForwardMatrix1: CoreFoundation.CFString
export var kCGImagePropertyDNGForwardMatrix2: CoreFoundation.CFString
export var kCGImagePropertyDNGLensInfo: CoreFoundation.CFString
export var kCGImagePropertyDNGLinearResponseLimit: CoreFoundation.CFString
export var kCGImagePropertyDNGLinearizationTable: CoreFoundation.CFString
export var kCGImagePropertyDNGLocalizedCameraModel: CoreFoundation.CFString
export var kCGImagePropertyDNGMakerNoteSafety: CoreFoundation.CFString
export var kCGImagePropertyDNGMaskedAreas: CoreFoundation.CFString
export var kCGImagePropertyDNGNewRawImageDigest: CoreFoundation.CFString
export var kCGImagePropertyDNGNoiseProfile: CoreFoundation.CFString
export var kCGImagePropertyDNGNoiseReductionApplied: CoreFoundation.CFString
export var kCGImagePropertyDNGOpcodeList1: CoreFoundation.CFString
export var kCGImagePropertyDNGOpcodeList2: CoreFoundation.CFString
export var kCGImagePropertyDNGOpcodeList3: CoreFoundation.CFString
export var kCGImagePropertyDNGOriginalBestQualityFinalSize: CoreFoundation.CFString
export var kCGImagePropertyDNGOriginalDefaultCropSize: CoreFoundation.CFString
export var kCGImagePropertyDNGOriginalDefaultFinalSize: CoreFoundation.CFString
export var kCGImagePropertyDNGOriginalRawFileData: CoreFoundation.CFString
export var kCGImagePropertyDNGOriginalRawFileDigest: CoreFoundation.CFString
export var kCGImagePropertyDNGOriginalRawFileName: CoreFoundation.CFString
export var kCGImagePropertyDNGPreviewApplicationName: CoreFoundation.CFString
export var kCGImagePropertyDNGPreviewApplicationVersion: CoreFoundation.CFString
export var kCGImagePropertyDNGPreviewColorSpace: CoreFoundation.CFString
export var kCGImagePropertyDNGPreviewDateTime: CoreFoundation.CFString
export var kCGImagePropertyDNGPreviewSettingsDigest: CoreFoundation.CFString
export var kCGImagePropertyDNGPreviewSettingsName: CoreFoundation.CFString
export var kCGImagePropertyDNGPrivateData: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileCalibrationSignature: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileCopyright: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileEmbedPolicy: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileHueSatMapData1: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileHueSatMapData2: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileHueSatMapDims: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileHueSatMapEncoding: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileLookTableData: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileLookTableDims: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileLookTableEncoding: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileName: CoreFoundation.CFString
export var kCGImagePropertyDNGProfileToneCurve: CoreFoundation.CFString
export var kCGImagePropertyDNGRawDataUniqueID: CoreFoundation.CFString
export var kCGImagePropertyDNGRawImageDigest: CoreFoundation.CFString
export var kCGImagePropertyDNGRawToPreviewGain: CoreFoundation.CFString
export var kCGImagePropertyDNGReductionMatrix1: CoreFoundation.CFString
export var kCGImagePropertyDNGReductionMatrix2: CoreFoundation.CFString
export var kCGImagePropertyDNGRowInterleaveFactor: CoreFoundation.CFString
export var kCGImagePropertyDNGShadowScale: CoreFoundation.CFString
export var kCGImagePropertyDNGSubTileBlockSize: CoreFoundation.CFString
export var kCGImagePropertyDNGUniqueCameraModel: CoreFoundation.CFString
export var kCGImagePropertyDNGVersion: CoreFoundation.CFString
export var kCGImagePropertyDNGWarpFisheye: CoreFoundation.CFString
export var kCGImagePropertyDNGWarpRectilinear: CoreFoundation.CFString
export var kCGImagePropertyDNGWhiteLevel: CoreFoundation.CFString
export var kCGImagePropertyDPIHeight: CoreFoundation.CFString
export var kCGImagePropertyDPIWidth: CoreFoundation.CFString
export var kCGImagePropertyDepth: CoreFoundation.CFString
export var kCGImagePropertyExifApertureValue: CoreFoundation.CFString
export var kCGImagePropertyExifAuxDictionary: CoreFoundation.CFString
export var kCGImagePropertyExifAuxFirmware: CoreFoundation.CFString
export var kCGImagePropertyExifAuxFlashCompensation: CoreFoundation.CFString
export var kCGImagePropertyExifAuxImageNumber: CoreFoundation.CFString
export var kCGImagePropertyExifAuxLensID: CoreFoundation.CFString
export var kCGImagePropertyExifAuxLensInfo: CoreFoundation.CFString
export var kCGImagePropertyExifAuxLensModel: CoreFoundation.CFString
export var kCGImagePropertyExifAuxLensSerialNumber: CoreFoundation.CFString
export var kCGImagePropertyExifAuxOwnerName: CoreFoundation.CFString
export var kCGImagePropertyExifAuxSerialNumber: CoreFoundation.CFString
export var kCGImagePropertyExifBodySerialNumber: CoreFoundation.CFString
export var kCGImagePropertyExifBrightnessValue: CoreFoundation.CFString
export var kCGImagePropertyExifCFAPattern: CoreFoundation.CFString
export var kCGImagePropertyExifCameraOwnerName: CoreFoundation.CFString
export var kCGImagePropertyExifColorSpace: CoreFoundation.CFString
export var kCGImagePropertyExifComponentsConfiguration: CoreFoundation.CFString
export var kCGImagePropertyExifCompositeImage: CoreFoundation.CFString
export var kCGImagePropertyExifCompressedBitsPerPixel: CoreFoundation.CFString
export var kCGImagePropertyExifContrast: CoreFoundation.CFString
export var kCGImagePropertyExifCustomRendered: CoreFoundation.CFString
export var kCGImagePropertyExifDateTimeDigitized: CoreFoundation.CFString
export var kCGImagePropertyExifDateTimeOriginal: CoreFoundation.CFString
export var kCGImagePropertyExifDeviceSettingDescription: CoreFoundation.CFString
export var kCGImagePropertyExifDictionary: CoreFoundation.CFString
export var kCGImagePropertyExifDigitalZoomRatio: CoreFoundation.CFString
export var kCGImagePropertyExifExposureBiasValue: CoreFoundation.CFString
export var kCGImagePropertyExifExposureIndex: CoreFoundation.CFString
export var kCGImagePropertyExifExposureMode: CoreFoundation.CFString
export var kCGImagePropertyExifExposureProgram: CoreFoundation.CFString
export var kCGImagePropertyExifExposureTime: CoreFoundation.CFString
export var kCGImagePropertyExifFNumber: CoreFoundation.CFString
export var kCGImagePropertyExifFileSource: CoreFoundation.CFString
export var kCGImagePropertyExifFlash: CoreFoundation.CFString
export var kCGImagePropertyExifFlashEnergy: CoreFoundation.CFString
export var kCGImagePropertyExifFlashPixVersion: CoreFoundation.CFString
export var kCGImagePropertyExifFocalLenIn35mmFilm: CoreFoundation.CFString
export var kCGImagePropertyExifFocalLength: CoreFoundation.CFString
export var kCGImagePropertyExifFocalPlaneResolutionUnit: CoreFoundation.CFString
export var kCGImagePropertyExifFocalPlaneXResolution: CoreFoundation.CFString
export var kCGImagePropertyExifFocalPlaneYResolution: CoreFoundation.CFString
export var kCGImagePropertyExifGainControl: CoreFoundation.CFString
export var kCGImagePropertyExifGamma: CoreFoundation.CFString
export var kCGImagePropertyExifISOSpeed: CoreFoundation.CFString
export var kCGImagePropertyExifISOSpeedLatitudeyyy: CoreFoundation.CFString
export var kCGImagePropertyExifISOSpeedLatitudezzz: CoreFoundation.CFString
export var kCGImagePropertyExifISOSpeedRatings: CoreFoundation.CFString
export var kCGImagePropertyExifImageUniqueID: CoreFoundation.CFString
export var kCGImagePropertyExifLensMake: CoreFoundation.CFString
export var kCGImagePropertyExifLensModel: CoreFoundation.CFString
export var kCGImagePropertyExifLensSerialNumber: CoreFoundation.CFString
export var kCGImagePropertyExifLensSpecification: CoreFoundation.CFString
export var kCGImagePropertyExifLightSource: CoreFoundation.CFString
export var kCGImagePropertyExifMakerNote: CoreFoundation.CFString
export var kCGImagePropertyExifMaxApertureValue: CoreFoundation.CFString
export var kCGImagePropertyExifMeteringMode: CoreFoundation.CFString
export var kCGImagePropertyExifOECF: CoreFoundation.CFString
export var kCGImagePropertyExifOffsetTime: CoreFoundation.CFString
export var kCGImagePropertyExifOffsetTimeDigitized: CoreFoundation.CFString
export var kCGImagePropertyExifOffsetTimeOriginal: CoreFoundation.CFString
export var kCGImagePropertyExifPixelXDimension: CoreFoundation.CFString
export var kCGImagePropertyExifPixelYDimension: CoreFoundation.CFString
export var kCGImagePropertyExifRecommendedExposureIndex: CoreFoundation.CFString
export var kCGImagePropertyExifRelatedSoundFile: CoreFoundation.CFString
export var kCGImagePropertyExifSaturation: CoreFoundation.CFString
export var kCGImagePropertyExifSceneCaptureType: CoreFoundation.CFString
export var kCGImagePropertyExifSceneType: CoreFoundation.CFString
export var kCGImagePropertyExifSensingMethod: CoreFoundation.CFString
export var kCGImagePropertyExifSensitivityType: CoreFoundation.CFString
export var kCGImagePropertyExifSharpness: CoreFoundation.CFString
export var kCGImagePropertyExifShutterSpeedValue: CoreFoundation.CFString
export var kCGImagePropertyExifSourceExposureTimesOfCompositeImage: CoreFoundation.CFString
export var kCGImagePropertyExifSourceImageNumberOfCompositeImage: CoreFoundation.CFString
export var kCGImagePropertyExifSpatialFrequencyResponse: CoreFoundation.CFString
export var kCGImagePropertyExifSpectralSensitivity: CoreFoundation.CFString
export var kCGImagePropertyExifStandardOutputSensitivity: CoreFoundation.CFString
export var kCGImagePropertyExifSubjectArea: CoreFoundation.CFString
export var kCGImagePropertyExifSubjectDistRange: CoreFoundation.CFString
export var kCGImagePropertyExifSubjectDistance: CoreFoundation.CFString
export var kCGImagePropertyExifSubjectLocation: CoreFoundation.CFString
export var kCGImagePropertyExifSubsecTime: CoreFoundation.CFString
export var kCGImagePropertyExifSubsecTimeDigitized: CoreFoundation.CFString
export var kCGImagePropertyExifSubsecTimeOrginal: CoreFoundation.CFString
export var kCGImagePropertyExifSubsecTimeOriginal: CoreFoundation.CFString
export var kCGImagePropertyExifUserComment: CoreFoundation.CFString
export var kCGImagePropertyExifVersion: CoreFoundation.CFString
export var kCGImagePropertyExifWhiteBalance: CoreFoundation.CFString
export var kCGImagePropertyFileContentsDictionary: CoreFoundation.CFString
export var kCGImagePropertyFileSize: CoreFoundation.CFString
export var kCGImagePropertyGIFCanvasPixelHeight: CoreFoundation.CFString
export var kCGImagePropertyGIFCanvasPixelWidth: CoreFoundation.CFString
export var kCGImagePropertyGIFDelayTime: CoreFoundation.CFString
export var kCGImagePropertyGIFDictionary: CoreFoundation.CFString
export var kCGImagePropertyGIFFrameInfoArray: CoreFoundation.CFString
export var kCGImagePropertyGIFHasGlobalColorMap: CoreFoundation.CFString
export var kCGImagePropertyGIFImageColorMap: CoreFoundation.CFString
export var kCGImagePropertyGIFLoopCount: CoreFoundation.CFString
export var kCGImagePropertyGIFUnclampedDelayTime: CoreFoundation.CFString
export var kCGImagePropertyGPSAltitude: CoreFoundation.CFString
export var kCGImagePropertyGPSAltitudeRef: CoreFoundation.CFString
export var kCGImagePropertyGPSAreaInformation: CoreFoundation.CFString
export var kCGImagePropertyGPSDOP: CoreFoundation.CFString
export var kCGImagePropertyGPSDateStamp: CoreFoundation.CFString
export var kCGImagePropertyGPSDestBearing: CoreFoundation.CFString
export var kCGImagePropertyGPSDestBearingRef: CoreFoundation.CFString
export var kCGImagePropertyGPSDestDistance: CoreFoundation.CFString
export var kCGImagePropertyGPSDestDistanceRef: CoreFoundation.CFString
export var kCGImagePropertyGPSDestLatitude: CoreFoundation.CFString
export var kCGImagePropertyGPSDestLatitudeRef: CoreFoundation.CFString
export var kCGImagePropertyGPSDestLongitude: CoreFoundation.CFString
export var kCGImagePropertyGPSDestLongitudeRef: CoreFoundation.CFString
export var kCGImagePropertyGPSDictionary: CoreFoundation.CFString
export var kCGImagePropertyGPSDifferental: CoreFoundation.CFString
export var kCGImagePropertyGPSHPositioningError: CoreFoundation.CFString
export var kCGImagePropertyGPSImgDirection: CoreFoundation.CFString
export var kCGImagePropertyGPSImgDirectionRef: CoreFoundation.CFString
export var kCGImagePropertyGPSLatitude: CoreFoundation.CFString
export var kCGImagePropertyGPSLatitudeRef: CoreFoundation.CFString
export var kCGImagePropertyGPSLongitude: CoreFoundation.CFString
export var kCGImagePropertyGPSLongitudeRef: CoreFoundation.CFString
export var kCGImagePropertyGPSMapDatum: CoreFoundation.CFString
export var kCGImagePropertyGPSMeasureMode: CoreFoundation.CFString
export var kCGImagePropertyGPSProcessingMethod: CoreFoundation.CFString
export var kCGImagePropertyGPSSatellites: CoreFoundation.CFString
export var kCGImagePropertyGPSSpeed: CoreFoundation.CFString
export var kCGImagePropertyGPSSpeedRef: CoreFoundation.CFString
export var kCGImagePropertyGPSStatus: CoreFoundation.CFString
export var kCGImagePropertyGPSTimeStamp: CoreFoundation.CFString
export var kCGImagePropertyGPSTrack: CoreFoundation.CFString
export var kCGImagePropertyGPSTrackRef: CoreFoundation.CFString
export var kCGImagePropertyGPSVersion: CoreFoundation.CFString
export var kCGImagePropertyGroupImageBaseline: CoreFoundation.CFString
export var kCGImagePropertyGroupImageDisparityAdjustment: CoreFoundation.CFString
export var kCGImagePropertyGroupImageIndexLeft: CoreFoundation.CFString
export var kCGImagePropertyGroupImageIndexRight: CoreFoundation.CFString
export var kCGImagePropertyGroupImageIsAlternateImage: CoreFoundation.CFString
export var kCGImagePropertyGroupImageIsLeftImage: CoreFoundation.CFString
export var kCGImagePropertyGroupImageIsRightImage: CoreFoundation.CFString
export var kCGImagePropertyGroupImagesAlternate: CoreFoundation.CFString
export var kCGImagePropertyGroupIndex: CoreFoundation.CFString
export var kCGImagePropertyGroupType: CoreFoundation.CFString
export var kCGImagePropertyGroupTypeAlternate: CoreFoundation.CFString
export var kCGImagePropertyGroupTypeStereoPair: CoreFoundation.CFString
export var kCGImagePropertyGroups: CoreFoundation.CFString
export var kCGImagePropertyHEICSCanvasPixelHeight: CoreFoundation.CFString
export var kCGImagePropertyHEICSCanvasPixelWidth: CoreFoundation.CFString
export var kCGImagePropertyHEICSDelayTime: CoreFoundation.CFString
export var kCGImagePropertyHEICSDictionary: CoreFoundation.CFString
export var kCGImagePropertyHEICSFrameInfoArray: CoreFoundation.CFString
export var kCGImagePropertyHEICSLoopCount: CoreFoundation.CFString
export var kCGImagePropertyHEICSUnclampedDelayTime: CoreFoundation.CFString
export var kCGImagePropertyHEIFDictionary: CoreFoundation.CFString
export var kCGImagePropertyHasAlpha: CoreFoundation.CFString
export var kCGImagePropertyHeight: CoreFoundation.CFString
export var kCGImagePropertyIPTCActionAdvised: CoreFoundation.CFString
export var kCGImagePropertyIPTCByline: CoreFoundation.CFString
export var kCGImagePropertyIPTCBylineTitle: CoreFoundation.CFString
export var kCGImagePropertyIPTCCaptionAbstract: CoreFoundation.CFString
export var kCGImagePropertyIPTCCategory: CoreFoundation.CFString
export var kCGImagePropertyIPTCCity: CoreFoundation.CFString
export var kCGImagePropertyIPTCContact: CoreFoundation.CFString
export var kCGImagePropertyIPTCContactInfoAddress: CoreFoundation.CFString
export var kCGImagePropertyIPTCContactInfoCity: CoreFoundation.CFString
export var kCGImagePropertyIPTCContactInfoCountry: CoreFoundation.CFString
export var kCGImagePropertyIPTCContactInfoEmails: CoreFoundation.CFString
export var kCGImagePropertyIPTCContactInfoPhones: CoreFoundation.CFString
export var kCGImagePropertyIPTCContactInfoPostalCode: CoreFoundation.CFString
export var kCGImagePropertyIPTCContactInfoStateProvince: CoreFoundation.CFString
export var kCGImagePropertyIPTCContactInfoWebURLs: CoreFoundation.CFString
export var kCGImagePropertyIPTCContentLocationCode: CoreFoundation.CFString
export var kCGImagePropertyIPTCContentLocationName: CoreFoundation.CFString
export var kCGImagePropertyIPTCCopyrightNotice: CoreFoundation.CFString
export var kCGImagePropertyIPTCCountryPrimaryLocationCode: CoreFoundation.CFString
export var kCGImagePropertyIPTCCountryPrimaryLocationName: CoreFoundation.CFString
export var kCGImagePropertyIPTCCreatorContactInfo: CoreFoundation.CFString
export var kCGImagePropertyIPTCCredit: CoreFoundation.CFString
export var kCGImagePropertyIPTCDateCreated: CoreFoundation.CFString
export var kCGImagePropertyIPTCDictionary: CoreFoundation.CFString
export var kCGImagePropertyIPTCDigitalCreationDate: CoreFoundation.CFString
export var kCGImagePropertyIPTCDigitalCreationTime: CoreFoundation.CFString
export var kCGImagePropertyIPTCEditStatus: CoreFoundation.CFString
export var kCGImagePropertyIPTCEditorialUpdate: CoreFoundation.CFString
export var kCGImagePropertyIPTCExpirationDate: CoreFoundation.CFString
export var kCGImagePropertyIPTCExpirationTime: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtAboutCvTerm: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtAboutCvTermCvId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtAboutCvTermId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtAboutCvTermName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtAboutCvTermRefinedAbout: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtAddlModelInfo: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkCircaDateCreated: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkContentDescription: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkContributionDescription: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkCopyrightNotice: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkCopyrightOwnerID: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkCopyrightOwnerName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkCreator: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkCreatorID: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkDateCreated: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkLicensorID: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkLicensorName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkOrObject: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkPhysicalDescription: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkSource: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkSourceInvURL: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkSourceInventoryNo: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkStylePeriod: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtArtworkTitle: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtAudioBitrate: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtAudioBitrateMode: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtAudioChannelCount: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtCircaDateCreated: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtContainerFormat: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtContainerFormatIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtContainerFormatName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtContributor: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtContributorIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtContributorName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtContributorRole: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtControlledVocabularyTerm: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtCopyrightYear: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtCreator: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtCreatorIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtCreatorName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtCreatorRole: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDataOnScreen: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDataOnScreenRegion: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDataOnScreenRegionD: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDataOnScreenRegionH: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDataOnScreenRegionText: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDataOnScreenRegionUnit: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDataOnScreenRegionW: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDataOnScreenRegionX: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDataOnScreenRegionY: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDigitalImageGUID: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDigitalSourceFileType: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDigitalSourceType: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDopesheet: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDopesheetLink: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDopesheetLinkLink: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtDopesheetLinkLinkQualifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtEmbdEncRightsExpr: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtEmbeddedEncodedRightsExpr: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtEmbeddedEncodedRightsExprLangID: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtEmbeddedEncodedRightsExprType: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtEpisode: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtEpisodeIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtEpisodeName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtEpisodeNumber: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtEvent: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtExternalMetadataLink: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtFeedIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtGenre: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtGenreCvId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtGenreCvTermId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtGenreCvTermName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtGenreCvTermRefinedAbout: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtHeadline: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtIPTCLastEdited: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLinkedEncRightsExpr: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLinkedEncodedRightsExpr: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLinkedEncodedRightsExprLangID: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLinkedEncodedRightsExprType: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationCity: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationCountryCode: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationCountryName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationCreated: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationGPSAltitude: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationGPSLatitude: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationGPSLongitude: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationLocationId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationLocationName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationProvinceState: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationShown: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationSublocation: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtLocationWorldRegion: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtMaxAvailHeight: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtMaxAvailWidth: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtModelAge: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtOrganisationInImageCode: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtOrganisationInImageName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonHeard: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonHeardIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonHeardName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonInImage: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonInImageCharacteristic: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonInImageCvTermCvId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonInImageCvTermId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonInImageCvTermName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonInImageCvTermRefinedAbout: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonInImageDescription: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonInImageId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonInImageName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPersonInImageWDetails: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtProductInImage: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtProductInImageDescription: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtProductInImageGTIN: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtProductInImageName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPublicationEvent: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPublicationEventDate: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPublicationEventIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtPublicationEventName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRating: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRatingRegion: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionCity: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionCountryCode: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionCountryName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionGPSAltitude: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionGPSLatitude: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionGPSLongitude: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionLocationId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionLocationName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionProvinceState: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionSublocation: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingRegionWorldRegion: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingScaleMaxValue: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingScaleMinValue: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingSourceLink: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingValue: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRatingValueLogoLink: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRegistryEntryRole: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRegistryID: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRegistryItemID: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtRegistryOrganisationID: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtReleaseReady: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtSeason: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtSeasonIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtSeasonName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtSeasonNumber: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtSeries: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtSeriesIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtSeriesName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtShownEvent: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtShownEventIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtShownEventName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtStorylineIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtStreamReady: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtStylePeriod: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtSupplyChainSource: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtSupplyChainSourceIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtSupplyChainSourceName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtTemporalCoverage: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtTemporalCoverageFrom: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtTemporalCoverageTo: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtTranscript: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtTranscriptLink: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtTranscriptLinkLink: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtTranscriptLinkLinkQualifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtVideoBitrate: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtVideoBitrateMode: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtVideoDisplayAspectRatio: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtVideoEncodingProfile: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtVideoShotType: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtVideoShotTypeIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtVideoShotTypeName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtVideoStreamsCount: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtVisualColor: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtWorkflowTag: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtWorkflowTagCvId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtWorkflowTagCvTermId: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtWorkflowTagCvTermName: CoreFoundation.CFString
export var kCGImagePropertyIPTCExtWorkflowTagCvTermRefinedAbout: CoreFoundation.CFString
export var kCGImagePropertyIPTCFixtureIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCHeadline: CoreFoundation.CFString
export var kCGImagePropertyIPTCImageOrientation: CoreFoundation.CFString
export var kCGImagePropertyIPTCImageType: CoreFoundation.CFString
export var kCGImagePropertyIPTCKeywords: CoreFoundation.CFString
export var kCGImagePropertyIPTCLanguageIdentifier: CoreFoundation.CFString
export var kCGImagePropertyIPTCObjectAttributeReference: CoreFoundation.CFString
export var kCGImagePropertyIPTCObjectCycle: CoreFoundation.CFString
export var kCGImagePropertyIPTCObjectName: CoreFoundation.CFString
export var kCGImagePropertyIPTCObjectTypeReference: CoreFoundation.CFString
export var kCGImagePropertyIPTCOriginalTransmissionReference: CoreFoundation.CFString
export var kCGImagePropertyIPTCOriginatingProgram: CoreFoundation.CFString
export var kCGImagePropertyIPTCProgramVersion: CoreFoundation.CFString
export var kCGImagePropertyIPTCProvinceState: CoreFoundation.CFString
export var kCGImagePropertyIPTCReferenceDate: CoreFoundation.CFString
export var kCGImagePropertyIPTCReferenceNumber: CoreFoundation.CFString
export var kCGImagePropertyIPTCReferenceService: CoreFoundation.CFString
export var kCGImagePropertyIPTCReleaseDate: CoreFoundation.CFString
export var kCGImagePropertyIPTCReleaseTime: CoreFoundation.CFString
export var kCGImagePropertyIPTCRightsUsageTerms: CoreFoundation.CFString
export var kCGImagePropertyIPTCScene: CoreFoundation.CFString
export var kCGImagePropertyIPTCSource: CoreFoundation.CFString
export var kCGImagePropertyIPTCSpecialInstructions: CoreFoundation.CFString
export var kCGImagePropertyIPTCStarRating: CoreFoundation.CFString
export var kCGImagePropertyIPTCSubLocation: CoreFoundation.CFString
export var kCGImagePropertyIPTCSubjectReference: CoreFoundation.CFString
export var kCGImagePropertyIPTCSupplementalCategory: CoreFoundation.CFString
export var kCGImagePropertyIPTCTimeCreated: CoreFoundation.CFString
export var kCGImagePropertyIPTCUrgency: CoreFoundation.CFString
export var kCGImagePropertyIPTCWriterEditor: CoreFoundation.CFString
export var kCGImagePropertyImageCount: CoreFoundation.CFString
export var kCGImagePropertyImageIndex: CoreFoundation.CFString
export var kCGImagePropertyImages: CoreFoundation.CFString
export var kCGImagePropertyIsFloat: CoreFoundation.CFString
export var kCGImagePropertyIsIndexed: CoreFoundation.CFString
export var kCGImagePropertyJFIFDensityUnit: CoreFoundation.CFString
export var kCGImagePropertyJFIFDictionary: CoreFoundation.CFString
export var kCGImagePropertyJFIFIsProgressive: CoreFoundation.CFString
export var kCGImagePropertyJFIFVersion: CoreFoundation.CFString
export var kCGImagePropertyJFIFXDensity: CoreFoundation.CFString
export var kCGImagePropertyJFIFYDensity: CoreFoundation.CFString
export var kCGImagePropertyMakerAppleDictionary: CoreFoundation.CFString
export var kCGImagePropertyMakerCanonAspectRatioInfo: CoreFoundation.CFString
export var kCGImagePropertyMakerCanonCameraSerialNumber: CoreFoundation.CFString
export var kCGImagePropertyMakerCanonContinuousDrive: CoreFoundation.CFString
export var kCGImagePropertyMakerCanonDictionary: CoreFoundation.CFString
export var kCGImagePropertyMakerCanonFirmware: CoreFoundation.CFString
export var kCGImagePropertyMakerCanonFlashExposureComp: CoreFoundation.CFString
export var kCGImagePropertyMakerCanonImageSerialNumber: CoreFoundation.CFString
export var kCGImagePropertyMakerCanonLensModel: CoreFoundation.CFString
export var kCGImagePropertyMakerCanonOwnerName: CoreFoundation.CFString
export var kCGImagePropertyMakerFujiDictionary: CoreFoundation.CFString
export var kCGImagePropertyMakerMinoltaDictionary: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonCameraSerialNumber: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonColorMode: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonDictionary: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonDigitalZoom: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonFlashExposureComp: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonFlashSetting: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonFocusDistance: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonFocusMode: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonISOSelection: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonISOSetting: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonImageAdjustment: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonLensAdapter: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonLensInfo: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonLensType: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonQuality: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonSharpenMode: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonShootingMode: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonShutterCount: CoreFoundation.CFString
export var kCGImagePropertyMakerNikonWhiteBalanceMode: CoreFoundation.CFString
export var kCGImagePropertyMakerOlympusDictionary: CoreFoundation.CFString
export var kCGImagePropertyMakerPentaxDictionary: CoreFoundation.CFString
export var kCGImagePropertyNamedColorSpace: CoreFoundation.CFString
export var kCGImagePropertyOpenEXRAspectRatio: CoreFoundation.CFString
export var kCGImagePropertyOpenEXRDictionary: CoreFoundation.CFString
export var kCGImagePropertyOrientation: CoreFoundation.CFString
export var kCGImagePropertyPNGAuthor: CoreFoundation.CFString
export var kCGImagePropertyPNGChromaticities: CoreFoundation.CFString
export var kCGImagePropertyPNGComment: CoreFoundation.CFString
export var kCGImagePropertyPNGCompressionFilter: CoreFoundation.CFString
export var kCGImagePropertyPNGCopyright: CoreFoundation.CFString
export var kCGImagePropertyPNGCreationTime: CoreFoundation.CFString
export var kCGImagePropertyPNGDescription: CoreFoundation.CFString
export var kCGImagePropertyPNGDictionary: CoreFoundation.CFString
export var kCGImagePropertyPNGDisclaimer: CoreFoundation.CFString
export var kCGImagePropertyPNGGamma: CoreFoundation.CFString
export var kCGImagePropertyPNGInterlaceType: CoreFoundation.CFString
export var kCGImagePropertyPNGModificationTime: CoreFoundation.CFString
export var kCGImagePropertyPNGPixelsAspectRatio: CoreFoundation.CFString
export var kCGImagePropertyPNGSoftware: CoreFoundation.CFString
export var kCGImagePropertyPNGSource: CoreFoundation.CFString
export var kCGImagePropertyPNGTitle: CoreFoundation.CFString
export var kCGImagePropertyPNGTransparency: CoreFoundation.CFString
export var kCGImagePropertyPNGWarning: CoreFoundation.CFString
export var kCGImagePropertyPNGXPixelsPerMeter: CoreFoundation.CFString
export var kCGImagePropertyPNGYPixelsPerMeter: CoreFoundation.CFString
export var kCGImagePropertyPNGsRGBIntent: CoreFoundation.CFString
export var kCGImagePropertyPixelFormat: CoreFoundation.CFString
export var kCGImagePropertyPixelHeight: CoreFoundation.CFString
export var kCGImagePropertyPixelWidth: CoreFoundation.CFString
export var kCGImagePropertyPrimaryImage: CoreFoundation.CFString
export var kCGImagePropertyProfileName: CoreFoundation.CFString
export var kCGImagePropertyRawDictionary: CoreFoundation.CFString
export var kCGImagePropertyTGACompression: CoreFoundation.CFString
export var kCGImagePropertyTGADictionary: CoreFoundation.CFString
export var kCGImagePropertyTIFFArtist: CoreFoundation.CFString
export var kCGImagePropertyTIFFCompression: CoreFoundation.CFString
export var kCGImagePropertyTIFFCopyright: CoreFoundation.CFString
export var kCGImagePropertyTIFFDateTime: CoreFoundation.CFString
export var kCGImagePropertyTIFFDictionary: CoreFoundation.CFString
export var kCGImagePropertyTIFFDocumentName: CoreFoundation.CFString
export var kCGImagePropertyTIFFHostComputer: CoreFoundation.CFString
export var kCGImagePropertyTIFFImageDescription: CoreFoundation.CFString
export var kCGImagePropertyTIFFMake: CoreFoundation.CFString
export var kCGImagePropertyTIFFModel: CoreFoundation.CFString
export var kCGImagePropertyTIFFOrientation: CoreFoundation.CFString
export var kCGImagePropertyTIFFPhotometricInterpretation: CoreFoundation.CFString
export var kCGImagePropertyTIFFPrimaryChromaticities: CoreFoundation.CFString
export var kCGImagePropertyTIFFResolutionUnit: CoreFoundation.CFString
export var kCGImagePropertyTIFFSoftware: CoreFoundation.CFString
export var kCGImagePropertyTIFFTileLength: CoreFoundation.CFString
export var kCGImagePropertyTIFFTileWidth: CoreFoundation.CFString
export var kCGImagePropertyTIFFTransferFunction: CoreFoundation.CFString
export var kCGImagePropertyTIFFWhitePoint: CoreFoundation.CFString
export var kCGImagePropertyTIFFXResolution: CoreFoundation.CFString
export var kCGImagePropertyTIFFYResolution: CoreFoundation.CFString
export var kCGImagePropertyThumbnailImages: CoreFoundation.CFString
export var kCGImagePropertyWebPCanvasPixelHeight: CoreFoundation.CFString
export var kCGImagePropertyWebPCanvasPixelWidth: CoreFoundation.CFString
export var kCGImagePropertyWebPDelayTime: CoreFoundation.CFString
export var kCGImagePropertyWebPDictionary: CoreFoundation.CFString
export var kCGImagePropertyWebPFrameInfoArray: CoreFoundation.CFString
export var kCGImagePropertyWebPLoopCount: CoreFoundation.CFString
export var kCGImagePropertyWebPUnclampedDelayTime: CoreFoundation.CFString
export var kCGImagePropertyWidth: CoreFoundation.CFString
export var kCGImageSourceCreateThumbnailFromImageAlways: CoreFoundation.CFString
export var kCGImageSourceCreateThumbnailFromImageIfAbsent: CoreFoundation.CFString
export var kCGImageSourceCreateThumbnailWithTransform: CoreFoundation.CFString
export var kCGImageSourceShouldAllowFloat: CoreFoundation.CFString
export var kCGImageSourceShouldCache: CoreFoundation.CFString
export var kCGImageSourceShouldCacheImmediately: CoreFoundation.CFString
export var kCGImageSourceSubsampleFactor: CoreFoundation.CFString
export var kCGImageSourceThumbnailMaxPixelSize: CoreFoundation.CFString
export var kCGImageSourceTypeIdentifierHint: CoreFoundation.CFString
export var kIIOCameraExtrinsics_CoordinateSystemID: CoreFoundation.CFString
export var kIIOCameraExtrinsics_Position: CoreFoundation.CFString
export var kIIOCameraExtrinsics_Rotation: CoreFoundation.CFString
export var kIIOCameraModelType_GenericPinhole: CoreFoundation.CFString
export var kIIOCameraModelType_SimplifiedPinhole: CoreFoundation.CFString
export var kIIOCameraModel_Intrinsics: CoreFoundation.CFString
export var kIIOCameraModel_ModelType: CoreFoundation.CFString
export var kIIOMetadata_CameraExtrinsicsKey: CoreFoundation.CFString
export var kIIOMetadata_CameraModelKey: CoreFoundation.CFString
export var IIO_HAS_IOSURFACE: Swift.Int32
export var IMAGEIO_PNG_FILTER_AVG: Swift.Int32
export var IMAGEIO_PNG_FILTER_NONE: Swift.Int32
export var IMAGEIO_PNG_FILTER_PAETH: Swift.Int32
export var IMAGEIO_PNG_FILTER_SUB: Swift.Int32
export var IMAGEIO_PNG_FILTER_UP: Swift.Int32
export var IMAGEIO_PNG_NO_FILTERS: Swift.Int32