export * from "./CVTimeStampFlags"
export * from "./CVTimeStamp"
export * from "./CVTimeFlags"
export * from "./CVTime"
export * from "./CVSMPTETimeType"
export * from "./CVSMPTETimeFlags"
export * from "./CVSMPTETime"
export * from "./CVPlanarPixelBufferInfo_YCbCrPlanar"
export * from "./CVPlanarPixelBufferInfo_YCbCrBiPlanar"
export * from "./CVPlanarPixelBufferInfo"
export * from "./CVPlanarComponentInfo"
export * from "./CVPixelBufferPoolFlushFlags"
export * from "./CVPixelBufferPool"
export * from "./CVPixelBufferLockFlags"
export * from "./CVOpenGLESTextureCache"
export * from "./CVMetalTextureCache"
export * from "./CVFillExtendedPixelsCallBackData"
export * from "./CVBuffer"
export * from "./CVAttachmentMode"

import * as IOSurface from 'IOSurface';
import * as OpenGLES from 'OpenGLES';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreVideo from 'CoreVideo';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVBufferCopyAttachment(param1: CoreVideo.CVBuffer, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<CoreVideo.CVAttachmentMode>): AnyObject;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVBufferCopyAttachments(param1: CoreVideo.CVBuffer, param2: CoreVideo.CVAttachmentMode): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVBufferGetAttachment(param1: CoreVideo.CVBuffer, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<CoreVideo.CVAttachmentMode>): Swift.Unmanaged<AnyObject>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVBufferGetAttachments(param1: CoreVideo.CVBuffer, param2: CoreVideo.CVAttachmentMode): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVBufferHasAttachment(param1: CoreVideo.CVBuffer, param2: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVBufferPropagateAttachments(param1: CoreVideo.CVBuffer, param2: CoreVideo.CVBuffer): void;
/**
 * @paramLabel _
 */
export function CVBufferRemoveAllAttachments(param1: CoreVideo.CVBuffer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVBufferRemoveAttachment(param1: CoreVideo.CVBuffer, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVBufferSetAttachment(param1: CoreVideo.CVBuffer, param2: CoreFoundation.CFString, param3: AnyObject, param4: CoreVideo.CVAttachmentMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVBufferSetAttachments(param1: CoreVideo.CVBuffer, param2: CoreFoundation.CFDictionary, param3: CoreVideo.CVAttachmentMode): void;
/**
 * @paramLabel _
 */
export function CVColorPrimariesGetIntegerCodePointForString(param1: CoreFoundation.CFString): Swift.Int32;
/**
 * @paramLabel _
 */
export function CVColorPrimariesGetStringForIntegerCodePoint(param1: Swift.Int32): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 */
export function CVImageBufferCreateColorSpaceFromAttachments(param1: CoreFoundation.CFDictionary): Swift.Unmanaged<CoreGraphics.CGColorSpace>;
/**
 * @paramLabel _
 */
export function CVImageBufferGetCleanRect(param1: CoreVideo.CVBuffer): CoreFoundation.CGRect;
/**
 * @paramLabel _
 */
export function CVImageBufferGetDisplaySize(param1: CoreVideo.CVBuffer): CoreFoundation.CGSize;
/**
 * @paramLabel _
 */
export function CVImageBufferGetEncodedSize(param1: CoreVideo.CVBuffer): CoreFoundation.CGSize;
/**
 * @paramLabel _
 */
export function CVImageBufferIsFlipped(param1: CoreVideo.CVBuffer): Swift.Bool;
/**
 * @paramLabel _
 */
export function CVIsCompressedPixelFormatAvailable(param1: Swift.UInt32): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVMetalTextureCacheCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFDictionary, param3: Metal.MTLDevice, param4: CoreFoundation.CFDictionary, param5: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVMetalTextureCacheCreateTextureFromImage(param1: CoreFoundation.CFAllocator, param2: CoreVideo.CVMetalTextureCache, param3: CoreVideo.CVBuffer, param4: CoreFoundation.CFDictionary, param5: Metal.MTLPixelFormat, param6: Swift.Int, param7: Swift.Int, param8: Swift.Int, param9: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVMetalTextureCacheFlush(param1: CoreVideo.CVMetalTextureCache, param2: Swift.UInt64): void;
export function CVMetalTextureCacheGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVMetalTextureGetCleanTexCoords(param1: CoreVideo.CVBuffer, param2: Swift.UnsafeMutablePointer<Swift.Float>, param3: Swift.UnsafeMutablePointer<Swift.Float>, param4: Swift.UnsafeMutablePointer<Swift.Float>, param5: Swift.UnsafeMutablePointer<Swift.Float>): void;
/**
 * @paramLabel _
 */
export function CVMetalTextureGetTexture(param1: CoreVideo.CVBuffer): Metal.MTLTexture;
export function CVMetalTextureGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CVMetalTextureIsFlipped(param1: CoreVideo.CVBuffer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVOpenGLESTextureCacheCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFDictionary, param3: OpenGLES.EAGLContext, param4: CoreFoundation.CFDictionary, param5: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVOpenGLESTextureCacheCreateTextureFromImage(param1: CoreFoundation.CFAllocator, param2: CoreVideo.CVOpenGLESTextureCache, param3: CoreVideo.CVBuffer, param4: CoreFoundation.CFDictionary, param5: Swift.UInt32, param6: Swift.Int32, param7: Swift.Int32, param8: Swift.Int32, param9: Swift.UInt32, param10: Swift.UInt32, param11: Swift.Int, param12: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVOpenGLESTextureCacheFlush(param1: CoreVideo.CVOpenGLESTextureCache, param2: Swift.UInt64): void;
export function CVOpenGLESTextureCacheGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVOpenGLESTextureGetCleanTexCoords(param1: CoreVideo.CVBuffer, param2: Swift.UnsafeMutablePointer<Swift.Float>, param3: Swift.UnsafeMutablePointer<Swift.Float>, param4: Swift.UnsafeMutablePointer<Swift.Float>, param5: Swift.UnsafeMutablePointer<Swift.Float>): void;
/**
 * @paramLabel _
 */
export function CVOpenGLESTextureGetName(param1: CoreVideo.CVBuffer): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CVOpenGLESTextureGetTarget(param1: CoreVideo.CVBuffer): Swift.UInt32;
export function CVOpenGLESTextureGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CVOpenGLESTextureIsFlipped(param1: CoreVideo.CVBuffer): Swift.Bool;
/**
 * @paramLabel _
 */
export function CVPixelBufferCopyCreationAttributes(param1: CoreVideo.CVBuffer): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferCreate(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.Int, param4: Swift.UInt32, param5: CoreFoundation.CFDictionary, param6: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferCreateResolvedAttributesDictionary(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFArray, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferCreateWithBytes(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.Int, param4: Swift.UInt32, param5: Swift.UnsafeMutableRawPointer, param6: Swift.Int, param7: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeRawPointer])=> void, param8: Swift.UnsafeMutableRawPointer, param9: CoreFoundation.CFDictionary, param10: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferCreateWithIOSurface(param1: CoreFoundation.CFAllocator, param2: IOSurface.IOSurfaceRef, param3: CoreFoundation.CFDictionary, param4: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferCreateWithPlanarBytes(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.Int, param4: Swift.UInt32, param5: Swift.UnsafeMutableRawPointer, param6: Swift.Int, param7: Swift.Int, param8: Swift.UnsafeMutablePointer, param9: Swift.UnsafeMutablePointer<Swift.Int>, param10: Swift.UnsafeMutablePointer<Swift.Int>, param11: Swift.UnsafeMutablePointer<Swift.Int>, param12: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeRawPointer, Swift.Int, Swift.Int, Swift.UnsafeMutablePointer])=> void, param13: Swift.UnsafeMutableRawPointer, param14: CoreFoundation.CFDictionary, param15: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CVPixelBufferFillExtendedPixels(param1: CoreVideo.CVBuffer): Swift.Int32;
/**
 * @paramLabel _
 */
export function CVPixelBufferGetBaseAddress(param1: CoreVideo.CVBuffer): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferGetBaseAddressOfPlane(param1: CoreVideo.CVBuffer, param2: Swift.Int): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 */
export function CVPixelBufferGetBytesPerRow(param1: CoreVideo.CVBuffer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferGetBytesPerRowOfPlane(param1: CoreVideo.CVBuffer, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function CVPixelBufferGetDataSize(param1: CoreVideo.CVBuffer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferGetExtendedPixels(param1: CoreVideo.CVBuffer, param2: Swift.UnsafeMutablePointer<Swift.Int>, param3: Swift.UnsafeMutablePointer<Swift.Int>, param4: Swift.UnsafeMutablePointer<Swift.Int>, param5: Swift.UnsafeMutablePointer<Swift.Int>): void;
/**
 * @paramLabel _
 */
export function CVPixelBufferGetHeight(param1: CoreVideo.CVBuffer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferGetHeightOfPlane(param1: CoreVideo.CVBuffer, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function CVPixelBufferGetIOSurface(param1: CoreVideo.CVBuffer): Swift.Unmanaged<IOSurface.IOSurfaceRef>;
/**
 * @paramLabel _
 */
export function CVPixelBufferGetPixelFormatType(param1: CoreVideo.CVBuffer): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CVPixelBufferGetPlaneCount(param1: CoreVideo.CVBuffer): Swift.Int;
export function CVPixelBufferGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CVPixelBufferGetWidth(param1: CoreVideo.CVBuffer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferGetWidthOfPlane(param1: CoreVideo.CVBuffer, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function CVPixelBufferIsPlanar(param1: CoreVideo.CVBuffer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferLockBaseAddress(param1: CoreVideo.CVBuffer, param2: CoreVideo.CVPixelBufferLockFlags): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferPoolCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFDictionary, param3: CoreFoundation.CFDictionary, param4: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferPoolCreatePixelBuffer(param1: CoreFoundation.CFAllocator, param2: CoreVideo.CVPixelBufferPool, param3: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferPoolCreatePixelBufferWithAuxAttributes(param1: CoreFoundation.CFAllocator, param2: CoreVideo.CVPixelBufferPool, param3: CoreFoundation.CFDictionary, param4: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferPoolFlush(param1: CoreVideo.CVPixelBufferPool, param2: CoreVideo.CVPixelBufferPoolFlushFlags): void;
/**
 * @paramLabel _
 */
export function CVPixelBufferPoolGetAttributes(param1: CoreVideo.CVPixelBufferPool): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 */
export function CVPixelBufferPoolGetPixelBufferAttributes(param1: CoreVideo.CVPixelBufferPool): CoreFoundation.CFDictionary;
export function CVPixelBufferPoolGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelBufferUnlockBaseAddress(param1: CoreVideo.CVBuffer, param2: CoreVideo.CVPixelBufferLockFlags): Swift.Int32;
/**
 * @paramLabel _
 */
export function CVPixelFormatDescriptionArrayCreateWithAllPixelFormatTypes(param1: CoreFoundation.CFAllocator): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelFormatDescriptionCreateWithPixelFormatType(param1: CoreFoundation.CFAllocator, param2: Swift.UInt32): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CVPixelFormatDescriptionRegisterDescriptionWithPixelFormatType(param1: CoreFoundation.CFDictionary, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function CVTransferFunctionGetIntegerCodePointForString(param1: CoreFoundation.CFString): Swift.Int32;
/**
 * @paramLabel _
 */
export function CVTransferFunctionGetStringForIntegerCodePoint(param1: Swift.Int32): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 */
export function CVYCbCrMatrixGetIntegerCodePointForString(param1: CoreFoundation.CFString): Swift.Int32;
/**
 * @paramLabel _
 */
export function CVYCbCrMatrixGetStringForIntegerCodePoint(param1: Swift.Int32): Swift.Unmanaged<CoreFoundation.CFString>;
export var kCVBufferMovieTimeKey: CoreFoundation.CFString
export var kCVBufferNonPropagatedAttachmentsKey: CoreFoundation.CFString
export var kCVBufferPropagatedAttachmentsKey: CoreFoundation.CFString
export var kCVBufferTimeScaleKey: CoreFoundation.CFString
export var kCVBufferTimeValueKey: CoreFoundation.CFString
export var kCVImageBufferAlphaChannelIsOpaque: CoreFoundation.CFString
export var kCVImageBufferAlphaChannelModeKey: CoreFoundation.CFString
export var kCVImageBufferAlphaChannelMode_PremultipliedAlpha: CoreFoundation.CFString
export var kCVImageBufferAlphaChannelMode_StraightAlpha: CoreFoundation.CFString
export var kCVImageBufferAmbientViewingEnvironmentKey: CoreFoundation.CFString
export var kCVImageBufferCGColorSpaceKey: CoreFoundation.CFString
export var kCVImageBufferChromaLocationBottomFieldKey: CoreFoundation.CFString
export var kCVImageBufferChromaLocationTopFieldKey: CoreFoundation.CFString
export var kCVImageBufferChromaLocation_Bottom: CoreFoundation.CFString
export var kCVImageBufferChromaLocation_BottomLeft: CoreFoundation.CFString
export var kCVImageBufferChromaLocation_Center: CoreFoundation.CFString
export var kCVImageBufferChromaLocation_DV420: CoreFoundation.CFString
export var kCVImageBufferChromaLocation_Left: CoreFoundation.CFString
export var kCVImageBufferChromaLocation_Top: CoreFoundation.CFString
export var kCVImageBufferChromaLocation_TopLeft: CoreFoundation.CFString
export var kCVImageBufferChromaSubsamplingKey: CoreFoundation.CFString
export var kCVImageBufferChromaSubsampling_411: CoreFoundation.CFString
export var kCVImageBufferChromaSubsampling_420: CoreFoundation.CFString
export var kCVImageBufferChromaSubsampling_422: CoreFoundation.CFString
export var kCVImageBufferCleanApertureHeightKey: CoreFoundation.CFString
export var kCVImageBufferCleanApertureHorizontalOffsetKey: CoreFoundation.CFString
export var kCVImageBufferCleanApertureKey: CoreFoundation.CFString
export var kCVImageBufferCleanApertureVerticalOffsetKey: CoreFoundation.CFString
export var kCVImageBufferCleanApertureWidthKey: CoreFoundation.CFString
export var kCVImageBufferColorPrimariesKey: CoreFoundation.CFString
export var kCVImageBufferColorPrimaries_DCI_P3: CoreFoundation.CFString
export var kCVImageBufferColorPrimaries_EBU_3213: CoreFoundation.CFString
export var kCVImageBufferColorPrimaries_ITU_R_2020: CoreFoundation.CFString
export var kCVImageBufferColorPrimaries_ITU_R_709_2: CoreFoundation.CFString
export var kCVImageBufferColorPrimaries_P22: CoreFoundation.CFString
export var kCVImageBufferColorPrimaries_P3_D65: CoreFoundation.CFString
export var kCVImageBufferColorPrimaries_SMPTE_C: CoreFoundation.CFString
export var kCVImageBufferContentLightLevelInfoKey: CoreFoundation.CFString
export var kCVImageBufferDisplayDimensionsKey: CoreFoundation.CFString
export var kCVImageBufferDisplayHeightKey: CoreFoundation.CFString
export var kCVImageBufferDisplayWidthKey: CoreFoundation.CFString
export var kCVImageBufferFieldCountKey: CoreFoundation.CFString
export var kCVImageBufferFieldDetailKey: CoreFoundation.CFString
export var kCVImageBufferFieldDetailSpatialFirstLineEarly: CoreFoundation.CFString
export var kCVImageBufferFieldDetailSpatialFirstLineLate: CoreFoundation.CFString
export var kCVImageBufferFieldDetailTemporalBottomFirst: CoreFoundation.CFString
export var kCVImageBufferFieldDetailTemporalTopFirst: CoreFoundation.CFString
export var kCVImageBufferGammaLevelKey: CoreFoundation.CFString
export var kCVImageBufferICCProfileKey: CoreFoundation.CFString
export var kCVImageBufferMasteringDisplayColorVolumeKey: CoreFoundation.CFString
export var kCVImageBufferPixelAspectRatioHorizontalSpacingKey: CoreFoundation.CFString
export var kCVImageBufferPixelAspectRatioKey: CoreFoundation.CFString
export var kCVImageBufferPixelAspectRatioVerticalSpacingKey: CoreFoundation.CFString
export var kCVImageBufferPreferredCleanApertureKey: CoreFoundation.CFString
export var kCVImageBufferRegionOfInterestKey: CoreFoundation.CFString
export var kCVImageBufferTransferFunctionKey: CoreFoundation.CFString
export var kCVImageBufferTransferFunction_ITU_R_2020: CoreFoundation.CFString
export var kCVImageBufferTransferFunction_ITU_R_2100_HLG: CoreFoundation.CFString
export var kCVImageBufferTransferFunction_ITU_R_709_2: CoreFoundation.CFString
export var kCVImageBufferTransferFunction_Linear: CoreFoundation.CFString
export var kCVImageBufferTransferFunction_SMPTE_240M_1995: CoreFoundation.CFString
export var kCVImageBufferTransferFunction_SMPTE_ST_2084_PQ: CoreFoundation.CFString
export var kCVImageBufferTransferFunction_SMPTE_ST_428_1: CoreFoundation.CFString
export var kCVImageBufferTransferFunction_UseGamma: CoreFoundation.CFString
export var kCVImageBufferTransferFunction_sRGB: CoreFoundation.CFString
export var kCVImageBufferYCbCrMatrixKey: CoreFoundation.CFString
export var kCVImageBufferYCbCrMatrix_DCI_P3: CoreFoundation.CFString
export var kCVImageBufferYCbCrMatrix_ITU_R_2020: CoreFoundation.CFString
export var kCVImageBufferYCbCrMatrix_ITU_R_601_4: CoreFoundation.CFString
export var kCVImageBufferYCbCrMatrix_ITU_R_709_2: CoreFoundation.CFString
export var kCVImageBufferYCbCrMatrix_P3_D65: CoreFoundation.CFString
export var kCVImageBufferYCbCrMatrix_SMPTE_240M_1995: CoreFoundation.CFString
export var kCVIndefiniteTime: CoreVideo.CVTime
export var kCVMetalTextureCacheMaximumTextureAgeKey: CoreFoundation.CFString
export var kCVMetalTextureStorageMode: CoreFoundation.CFString
export var kCVMetalTextureUsage: CoreFoundation.CFString
export var kCVOpenGLESTextureCacheMaximumTextureAgeKey: CoreFoundation.CFString
export var kCVPixelBufferBytesPerRowAlignmentKey: CoreFoundation.CFString
export var kCVPixelBufferCGBitmapContextCompatibilityKey: CoreFoundation.CFString
export var kCVPixelBufferCGImageCompatibilityKey: CoreFoundation.CFString
export var kCVPixelBufferExtendedPixelsBottomKey: CoreFoundation.CFString
export var kCVPixelBufferExtendedPixelsLeftKey: CoreFoundation.CFString
export var kCVPixelBufferExtendedPixelsRightKey: CoreFoundation.CFString
export var kCVPixelBufferExtendedPixelsTopKey: CoreFoundation.CFString
export var kCVPixelBufferHeightKey: CoreFoundation.CFString
export var kCVPixelBufferIOSurfaceCoreAnimationCompatibilityKey: CoreFoundation.CFString
export var kCVPixelBufferIOSurfaceOpenGLESFBOCompatibilityKey: CoreFoundation.CFString
export var kCVPixelBufferIOSurfaceOpenGLESTextureCompatibilityKey: CoreFoundation.CFString
export var kCVPixelBufferIOSurfacePropertiesKey: CoreFoundation.CFString
export var kCVPixelBufferMemoryAllocatorKey: CoreFoundation.CFString
export var kCVPixelBufferMetalCompatibilityKey: CoreFoundation.CFString
export var kCVPixelBufferOpenGLCompatibilityKey: CoreFoundation.CFString
export var kCVPixelBufferOpenGLESCompatibilityKey: CoreFoundation.CFString
export var kCVPixelBufferOpenGLESTextureCacheCompatibilityKey: CoreFoundation.CFString
export var kCVPixelBufferPixelFormatTypeKey: CoreFoundation.CFString
export var kCVPixelBufferPlaneAlignmentKey: CoreFoundation.CFString
export var kCVPixelBufferPoolAllocationThresholdKey: CoreFoundation.CFString
export var kCVPixelBufferPoolFreeBufferNotification: CoreFoundation.CFString
export var kCVPixelBufferPoolMaximumBufferAgeKey: CoreFoundation.CFString
export var kCVPixelBufferPoolMinimumBufferCountKey: CoreFoundation.CFString
export var kCVPixelBufferProResRAWKey_BlackLevel: CoreFoundation.CFString
export var kCVPixelBufferProResRAWKey_ColorMatrix: CoreFoundation.CFString
export var kCVPixelBufferProResRAWKey_GainFactor: CoreFoundation.CFString
export var kCVPixelBufferProResRAWKey_MetadataExtension: CoreFoundation.CFString
export var kCVPixelBufferProResRAWKey_RecommendedCrop: CoreFoundation.CFString
export var kCVPixelBufferProResRAWKey_SenselSitingOffsets: CoreFoundation.CFString
export var kCVPixelBufferProResRAWKey_WhiteBalanceBlueFactor: CoreFoundation.CFString
export var kCVPixelBufferProResRAWKey_WhiteBalanceCCT: CoreFoundation.CFString
export var kCVPixelBufferProResRAWKey_WhiteBalanceRedFactor: CoreFoundation.CFString
export var kCVPixelBufferProResRAWKey_WhiteLevel: CoreFoundation.CFString
export var kCVPixelBufferVersatileBayerKey_BayerPattern: CoreFoundation.CFString
export var kCVPixelBufferWidthKey: CoreFoundation.CFString
export var kCVPixelFormatBitsPerBlock: CoreFoundation.CFString
export var kCVPixelFormatBlackBlock: CoreFoundation.CFString
export var kCVPixelFormatBlockHeight: CoreFoundation.CFString
export var kCVPixelFormatBlockHorizontalAlignment: CoreFoundation.CFString
export var kCVPixelFormatBlockVerticalAlignment: CoreFoundation.CFString
export var kCVPixelFormatBlockWidth: CoreFoundation.CFString
export var kCVPixelFormatCGBitmapContextCompatibility: CoreFoundation.CFString
export var kCVPixelFormatCGBitmapInfo: CoreFoundation.CFString
export var kCVPixelFormatCGImageCompatibility: CoreFoundation.CFString
export var kCVPixelFormatCodecType: CoreFoundation.CFString
export var kCVPixelFormatComponentRange: CoreFoundation.CFString
export var kCVPixelFormatComponentRange_FullRange: CoreFoundation.CFString
export var kCVPixelFormatComponentRange_VideoRange: CoreFoundation.CFString
export var kCVPixelFormatComponentRange_WideRange: CoreFoundation.CFString
export var kCVPixelFormatConstant: CoreFoundation.CFString
export var kCVPixelFormatContainsAlpha: CoreFoundation.CFString
export var kCVPixelFormatContainsGrayscale: CoreFoundation.CFString
export var kCVPixelFormatContainsRGB: CoreFoundation.CFString
export var kCVPixelFormatContainsSenselArray: CoreFoundation.CFString
export var kCVPixelFormatContainsYCbCr: CoreFoundation.CFString
export var kCVPixelFormatFillExtendedPixelsCallback: CoreFoundation.CFString
export var kCVPixelFormatFourCC: CoreFoundation.CFString
export var kCVPixelFormatHorizontalSubsampling: CoreFoundation.CFString
export var kCVPixelFormatName: CoreFoundation.CFString
export var kCVPixelFormatOpenGLCompatibility: CoreFoundation.CFString
export var kCVPixelFormatOpenGLESCompatibility: CoreFoundation.CFString
export var kCVPixelFormatOpenGLFormat: CoreFoundation.CFString
export var kCVPixelFormatOpenGLInternalFormat: CoreFoundation.CFString
export var kCVPixelFormatOpenGLType: CoreFoundation.CFString
export var kCVPixelFormatPlanes: CoreFoundation.CFString
export var kCVPixelFormatQDCompatibility: CoreFoundation.CFString
export var kCVPixelFormatType_128RGBAFloat: Swift.UInt32
export var kCVPixelFormatType_14Bayer_BGGR: Swift.UInt32
export var kCVPixelFormatType_14Bayer_GBRG: Swift.UInt32
export var kCVPixelFormatType_14Bayer_GRBG: Swift.UInt32
export var kCVPixelFormatType_14Bayer_RGGB: Swift.UInt32
export var kCVPixelFormatType_16BE555: Swift.UInt32
export var kCVPixelFormatType_16BE565: Swift.UInt32
export var kCVPixelFormatType_16Gray: Swift.UInt32
export var kCVPixelFormatType_16LE555: Swift.UInt32
export var kCVPixelFormatType_16LE5551: Swift.UInt32
export var kCVPixelFormatType_16LE565: Swift.UInt32
export var kCVPixelFormatType_16VersatileBayer: Swift.UInt32
export var kCVPixelFormatType_1IndexedGray_WhiteIsZero: Swift.UInt32
export var kCVPixelFormatType_1Monochrome: Swift.UInt32
export var kCVPixelFormatType_24BGR: Swift.UInt32
export var kCVPixelFormatType_24RGB: Swift.UInt32
export var kCVPixelFormatType_2Indexed: Swift.UInt32
export var kCVPixelFormatType_2IndexedGray_WhiteIsZero: Swift.UInt32
export var kCVPixelFormatType_30RGB: Swift.UInt32
export var kCVPixelFormatType_30RGBLEPackedWideGamut: Swift.UInt32
export var kCVPixelFormatType_32ABGR: Swift.UInt32
export var kCVPixelFormatType_32ARGB: Swift.UInt32
export var kCVPixelFormatType_32AlphaGray: Swift.UInt32
export var kCVPixelFormatType_32BGRA: Swift.UInt32
export var kCVPixelFormatType_32RGBA: Swift.UInt32
export var kCVPixelFormatType_40ARGBLEWideGamut: Swift.UInt32
export var kCVPixelFormatType_40ARGBLEWideGamutPremultiplied: Swift.UInt32
export var kCVPixelFormatType_420YpCbCr10BiPlanarFullRange: Swift.UInt32
export var kCVPixelFormatType_420YpCbCr10BiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_420YpCbCr8BiPlanarFullRange: Swift.UInt32
export var kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_420YpCbCr8Planar: Swift.UInt32
export var kCVPixelFormatType_420YpCbCr8PlanarFullRange: Swift.UInt32
export var kCVPixelFormatType_420YpCbCr8VideoRange_8A_TriPlanar: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr10: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr10BiPlanarFullRange: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr10BiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr16: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr16BiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr8: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr8BiPlanarFullRange: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr8BiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr8FullRange: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr8_yuvs: Swift.UInt32
export var kCVPixelFormatType_422YpCbCr_4A_8BiPlanar: Swift.UInt32
export var kCVPixelFormatType_4444AYpCbCr16: Swift.UInt32
export var kCVPixelFormatType_4444AYpCbCr8: Swift.UInt32
export var kCVPixelFormatType_4444YpCbCrA8: Swift.UInt32
export var kCVPixelFormatType_4444YpCbCrA8R: Swift.UInt32
export var kCVPixelFormatType_444YpCbCr10: Swift.UInt32
export var kCVPixelFormatType_444YpCbCr10BiPlanarFullRange: Swift.UInt32
export var kCVPixelFormatType_444YpCbCr10BiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_444YpCbCr16BiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_444YpCbCr16VideoRange_16A_TriPlanar: Swift.UInt32
export var kCVPixelFormatType_444YpCbCr8: Swift.UInt32
export var kCVPixelFormatType_444YpCbCr8BiPlanarFullRange: Swift.UInt32
export var kCVPixelFormatType_444YpCbCr8BiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_48RGB: Swift.UInt32
export var kCVPixelFormatType_4Indexed: Swift.UInt32
export var kCVPixelFormatType_4IndexedGray_WhiteIsZero: Swift.UInt32
export var kCVPixelFormatType_64ARGB: Swift.UInt32
export var kCVPixelFormatType_64RGBAHalf: Swift.UInt32
export var kCVPixelFormatType_64RGBALE: Swift.UInt32
export var kCVPixelFormatType_64RGBA_DownscaledProResRAW: Swift.UInt32
export var kCVPixelFormatType_8Indexed: Swift.UInt32
export var kCVPixelFormatType_8IndexedGray_WhiteIsZero: Swift.UInt32
export var kCVPixelFormatType_ARGB2101010LEPacked: Swift.UInt32
export var kCVPixelFormatType_DepthFloat16: Swift.UInt32
export var kCVPixelFormatType_DepthFloat32: Swift.UInt32
export var kCVPixelFormatType_DisparityFloat16: Swift.UInt32
export var kCVPixelFormatType_DisparityFloat32: Swift.UInt32
export var kCVPixelFormatType_Lossless_32BGRA: Swift.UInt32
export var kCVPixelFormatType_Lossless_420YpCbCr10PackedBiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_Lossless_420YpCbCr8BiPlanarFullRange: Swift.UInt32
export var kCVPixelFormatType_Lossless_420YpCbCr8BiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_Lossless_422YpCbCr10PackedBiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_Lossy_32BGRA: Swift.UInt32
export var kCVPixelFormatType_Lossy_420YpCbCr10PackedBiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_Lossy_420YpCbCr8BiPlanarFullRange: Swift.UInt32
export var kCVPixelFormatType_Lossy_420YpCbCr8BiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_Lossy_422YpCbCr10PackedBiPlanarVideoRange: Swift.UInt32
export var kCVPixelFormatType_OneComponent10: Swift.UInt32
export var kCVPixelFormatType_OneComponent12: Swift.UInt32
export var kCVPixelFormatType_OneComponent16: Swift.UInt32
export var kCVPixelFormatType_OneComponent16Half: Swift.UInt32
export var kCVPixelFormatType_OneComponent32Float: Swift.UInt32
export var kCVPixelFormatType_OneComponent8: Swift.UInt32
export var kCVPixelFormatType_TwoComponent16: Swift.UInt32
export var kCVPixelFormatType_TwoComponent16Half: Swift.UInt32
export var kCVPixelFormatType_TwoComponent32Float: Swift.UInt32
export var kCVPixelFormatType_TwoComponent8: Swift.UInt32
export var kCVPixelFormatVerticalSubsampling: CoreFoundation.CFString
export var kCVReturnAllocationFailed: Swift.Int32
export var kCVReturnDisplayLinkAlreadyRunning: Swift.Int32
export var kCVReturnDisplayLinkCallbacksNotSet: Swift.Int32
export var kCVReturnDisplayLinkNotRunning: Swift.Int32
export var kCVReturnError: Swift.Int32
export var kCVReturnFirst: Swift.Int32
export var kCVReturnInvalidArgument: Swift.Int32
export var kCVReturnInvalidDisplay: Swift.Int32
export var kCVReturnInvalidPixelBufferAttributes: Swift.Int32
export var kCVReturnInvalidPixelFormat: Swift.Int32
export var kCVReturnInvalidPoolAttributes: Swift.Int32
export var kCVReturnInvalidSize: Swift.Int32
export var kCVReturnLast: Swift.Int32
export var kCVReturnPixelBufferNotMetalCompatible: Swift.Int32
export var kCVReturnPixelBufferNotOpenGLCompatible: Swift.Int32
export var kCVReturnPoolAllocationFailed: Swift.Int32
export var kCVReturnRetry: Swift.Int32
export var kCVReturnSuccess: Swift.Int32
export var kCVReturnUnsupported: Swift.Int32
export var kCVReturnWouldExceedAllocationThreshold: Swift.Int32
export var kCVVersatileBayer_BayerPattern_BGGR: Swift.Int
export var kCVVersatileBayer_BayerPattern_GBRG: Swift.Int
export var kCVVersatileBayer_BayerPattern_GRBG: Swift.Int
export var kCVVersatileBayer_BayerPattern_RGGB: Swift.Int
export var kCVZeroTime: CoreVideo.CVTime
export var COREVIDEO_DECLARE_NULLABILITY: Swift.Bool
export var COREVIDEO_FALSE: Swift.Bool
export var COREVIDEO_INCLUDED_IOSURFACE_HEADER_FILE: Swift.Int32
export var COREVIDEO_SUPPORTS_COLORSPACE: Swift.Bool
export var COREVIDEO_SUPPORTS_DIRECT3D: Swift.Bool
export var COREVIDEO_SUPPORTS_DISPLAYLINK: Swift.Bool
export var COREVIDEO_SUPPORTS_GLES_TEX_IMAGE_IOSURFACE: Swift.Bool
export var COREVIDEO_SUPPORTS_IOSURFACE: Swift.Bool
export var COREVIDEO_SUPPORTS_IOSURFACE_PREFETCH: Swift.Bool
export var COREVIDEO_SUPPORTS_METAL: Swift.Bool
export var COREVIDEO_SUPPORTS_OPENGL: Swift.Bool
export var COREVIDEO_SUPPORTS_OPENGLES: Swift.Bool
export var COREVIDEO_SUPPORTS_PERMANENT_ALLOCATOR: Swift.Bool
export var COREVIDEO_SUPPORTS_PREFETCH: Swift.Bool
export var COREVIDEO_TRUE: Swift.Bool
export var COREVIDEO_USE_DERIVED_ENUMS_FOR_CONSTANTS: Swift.Bool
export var COREVIDEO_USE_EAGLCONTEXT_CLASS_IN_API: Swift.Int32
export var COREVIDEO_USE_IOSURFACEREF: Swift.Bool