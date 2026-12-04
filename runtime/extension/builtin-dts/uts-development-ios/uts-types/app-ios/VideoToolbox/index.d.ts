export * from "./VTPixelTransferSession"
export * from "./VTPixelRotationSession"
export * from "./VTMultiPassStorage"
export * from "./VTInt32Size"
export * from "./VTInt32Point"
export * from "./VTFrameSilo"
export * from "./VTEncodeInfoFlags"
export * from "./VTDecompressionSession"
export * from "./VTDecompressionOutputCallbackRecord"
export * from "./VTDecodeInfoFlags"
export * from "./VTDecodeFrameFlags"
export * from "./VTCompressionSessionOptionFlags"
export * from "./VTCompressionSession"

import * as CoreVideo from 'CoreVideo';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreMedia from 'CoreMedia';
import * as VideoToolbox from 'VideoToolbox';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel flags
 * @paramLabel _
 */
export function VTCompressionSessionBeginPass(param1: VideoToolbox.VTCompressionSession, flags: VideoToolbox.VTCompressionSessionOptionFlags, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel untilPresentationTimeStamp
 */
export function VTCompressionSessionCompleteFrames(param1: VideoToolbox.VTCompressionSession, untilPresentationTimeStamp: CoreMedia.CMTime): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel width
 * @paramLabel height
 * @paramLabel codecType
 * @paramLabel encoderSpecification
 * @paramLabel imageBufferAttributes
 * @paramLabel compressedDataAllocator
 * @paramLabel outputCallback
 * @paramLabel refcon
 * @paramLabel compressionSessionOut
 */
export function VTCompressionSessionCreate(allocator: CoreFoundation.CFAllocator, width: Swift.Int32, height: Swift.Int32, codecType: Swift.UInt32, encoderSpecification: CoreFoundation.CFDictionary, imageBufferAttributes: CoreFoundation.CFDictionary, compressedDataAllocator: CoreFoundation.CFAllocator, outputCallback: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer, Swift.Int32, VideoToolbox.VTEncodeInfoFlags, CoreMedia.CMSampleBuffer])=> void, refcon: Swift.UnsafeMutableRawPointer, compressionSessionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel imageBuffer
 * @paramLabel presentationTimeStamp
 * @paramLabel duration
 * @paramLabel frameProperties
 * @paramLabel sourceFrameRefcon
 * @paramLabel infoFlagsOut
 */
export function VTCompressionSessionEncodeFrame(param1: VideoToolbox.VTCompressionSession, imageBuffer: CoreVideo.CVBuffer, presentationTimeStamp: CoreMedia.CMTime, duration: CoreMedia.CMTime, frameProperties: CoreFoundation.CFDictionary, sourceFrameRefcon: Swift.UnsafeMutableRawPointer, infoFlagsOut: Swift.UnsafeMutablePointer<VideoToolbox.VTEncodeInfoFlags>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel imageBuffer
 * @paramLabel presentationTimeStamp
 * @paramLabel duration
 * @paramLabel frameProperties
 * @paramLabel infoFlagsOut
 * @paramLabel outputHandler
 */
export function VTCompressionSessionEncodeFrame(param1: VideoToolbox.VTCompressionSession, imageBuffer: CoreVideo.CVBuffer, presentationTimeStamp: CoreMedia.CMTime, duration: CoreMedia.CMTime, frameProperties: CoreFoundation.CFDictionary, infoFlagsOut: Swift.UnsafeMutablePointer<VideoToolbox.VTEncodeInfoFlags>, outputHandler: (param0: [Swift.Int32, VideoToolbox.VTEncodeInfoFlags, CoreMedia.CMSampleBuffer])=> void): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel furtherPassesRequestedOut
 * @paramLabel _
 */
export function VTCompressionSessionEndPass(param1: VideoToolbox.VTCompressionSession, furtherPassesRequestedOut: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 */
export function VTCompressionSessionGetPixelBufferPool(param1: VideoToolbox.VTCompressionSession): CoreVideo.CVPixelBufferPool;
/**
 * @paramLabel _
 * @paramLabel timeRangeCountOut
 * @paramLabel timeRangeArrayOut
 */
export function VTCompressionSessionGetTimeRangesForNextPass(param1: VideoToolbox.VTCompressionSession, timeRangeCountOut: Swift.UnsafeMutablePointer<Swift.Int>, timeRangeArrayOut: Swift.UnsafeMutablePointer): Swift.Int32;
export function VTCompressionSessionGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function VTCompressionSessionInvalidate(param1: VideoToolbox.VTCompressionSession): void;
/**
 * @paramLabel _
 */
export function VTCompressionSessionPrepareToEncodeFrames(param1: VideoToolbox.VTCompressionSession): Swift.Int32;
/**
 * @paramLabel width
 * @paramLabel height
 * @paramLabel codecType
 * @paramLabel encoderSpecification
 * @paramLabel encoderIDOut
 * @paramLabel supportedPropertiesOut
 */
export function VTCopySupportedPropertyDictionaryForEncoder(width: Swift.Int32, height: Swift.Int32, codecType: Swift.UInt32, encoderSpecification: CoreFoundation.CFDictionary, encoderIDOut: Swift.UnsafeMutablePointer, supportedPropertiesOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function VTCopyVideoEncoderList(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel options
 * @paramLabel imageOut
 */
export function VTCreateCGImageFromCVPixelBuffer(param1: CoreVideo.CVBuffer, options: CoreFoundation.CFDictionary, imageOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel formatDescription
 */
export function VTDecompressionSessionCanAcceptFormatDescription(param1: VideoToolbox.VTDecompressionSession, formatDescription: CoreMedia.CMFormatDescription): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel pixelBufferOut
 */
export function VTDecompressionSessionCopyBlackPixelBuffer(param1: VideoToolbox.VTDecompressionSession, pixelBufferOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel formatDescription
 * @paramLabel decoderSpecification
 * @paramLabel imageBufferAttributes
 * @paramLabel outputCallback
 * @paramLabel decompressionSessionOut
 */
export function VTDecompressionSessionCreate(allocator: CoreFoundation.CFAllocator, formatDescription: CoreMedia.CMFormatDescription, decoderSpecification: CoreFoundation.CFDictionary, imageBufferAttributes: CoreFoundation.CFDictionary, outputCallback: Swift.UnsafePointer<VideoToolbox.VTDecompressionOutputCallbackRecord>, decompressionSessionOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel sampleBuffer
 * @paramLabel flags
 * @paramLabel frameRefcon
 * @paramLabel infoFlagsOut
 */
export function VTDecompressionSessionDecodeFrame(param1: VideoToolbox.VTDecompressionSession, sampleBuffer: CoreMedia.CMSampleBuffer, flags: VideoToolbox.VTDecodeFrameFlags, frameRefcon: Swift.UnsafeMutableRawPointer, infoFlagsOut: Swift.UnsafeMutablePointer<VideoToolbox.VTDecodeInfoFlags>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel sampleBuffer
 * @paramLabel flags
 * @paramLabel infoFlagsOut
 * @paramLabel outputHandler
 */
export function VTDecompressionSessionDecodeFrame(param1: VideoToolbox.VTDecompressionSession, sampleBuffer: CoreMedia.CMSampleBuffer, flags: VideoToolbox.VTDecodeFrameFlags, infoFlagsOut: Swift.UnsafeMutablePointer<VideoToolbox.VTDecodeInfoFlags>, outputHandler: (param0: [Swift.Int32, VideoToolbox.VTDecodeInfoFlags, CoreVideo.CVBuffer, CoreMedia.CMTime, CoreMedia.CMTime])=> void): Swift.Int32;
/**
 * @paramLabel _
 */
export function VTDecompressionSessionFinishDelayedFrames(param1: VideoToolbox.VTDecompressionSession): Swift.Int32;
export function VTDecompressionSessionGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function VTDecompressionSessionInvalidate(param1: VideoToolbox.VTDecompressionSession): void;
/**
 * @paramLabel _
 */
export function VTDecompressionSessionWaitForAsynchronousFrames(param1: VideoToolbox.VTDecompressionSession): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel sampleBuffer
 */
export function VTFrameSiloAddSampleBuffer(param1: VideoToolbox.VTFrameSilo, sampleBuffer: CoreMedia.CMSampleBuffer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel in
 * @paramLabel handler
 */
export function VTFrameSiloCallBlockForEachSampleBuffer(param1: VideoToolbox.VTFrameSilo, _in: CoreMedia.CMTimeRange, handler: (param0: (CoreMedia.CMSampleBuffer))=> Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel in
 * @paramLabel refcon
 * @paramLabel callback
 */
export function VTFrameSiloCallFunctionForEachSampleBuffer(param1: VideoToolbox.VTFrameSilo, _in: CoreMedia.CMTimeRange, refcon: Swift.UnsafeMutableRawPointer, callback: (param0: [Swift.UnsafeMutableRawPointer, CoreMedia.CMSampleBuffer])=> Swift.Int32): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel fileURL
 * @paramLabel timeRange
 * @paramLabel options
 * @paramLabel frameSiloOut
 */
export function VTFrameSiloCreate(allocator: CoreFoundation.CFAllocator, fileURL: CoreFoundation.CFURL, timeRange: CoreMedia.CMTimeRange, options: CoreFoundation.CFDictionary, frameSiloOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel progressOut
 */
export function VTFrameSiloGetProgressOfCurrentPass(param1: VideoToolbox.VTFrameSilo, progressOut: Swift.UnsafeMutablePointer<Swift.Float>): Swift.Int32;
export function VTFrameSiloGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel timeRangeCount
 * @paramLabel timeRangeArray
 */
export function VTFrameSiloSetTimeRangesForNextPass(param1: VideoToolbox.VTFrameSilo, timeRangeCount: Swift.Int, timeRangeArray: Swift.UnsafePointer<CoreMedia.CMTimeRange>): Swift.Int32;
/**
 * @paramLabel _
 */
export function VTIsHardwareDecodeSupported(param1: Swift.UInt32): Swift.Bool;
/**
 * @paramLabel _
 */
export function VTMultiPassStorageClose(param1: VideoToolbox.VTMultiPassStorage): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel fileURL
 * @paramLabel timeRange
 * @paramLabel options
 * @paramLabel multiPassStorageOut
 */
export function VTMultiPassStorageCreate(allocator: CoreFoundation.CFAllocator, fileURL: CoreFoundation.CFURL, timeRange: CoreMedia.CMTimeRange, options: CoreFoundation.CFDictionary, multiPassStorageOut: Swift.UnsafeMutablePointer): Swift.Int32;
export function VTMultiPassStorageGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function VTPixelRotationSessionCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutablePointer): Swift.Int32;
export function VTPixelRotationSessionGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function VTPixelRotationSessionInvalidate(param1: VideoToolbox.VTPixelRotationSession): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function VTPixelRotationSessionRotateImage(param1: VideoToolbox.VTPixelRotationSession, param2: CoreVideo.CVBuffer, param3: CoreVideo.CVBuffer): Swift.Int32;
/**
 * @paramLabel allocator
 * @paramLabel pixelTransferSessionOut
 */
export function VTPixelTransferSessionCreate(allocator: CoreFoundation.CFAllocator, pixelTransferSessionOut: Swift.UnsafeMutablePointer): Swift.Int32;
export function VTPixelTransferSessionGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function VTPixelTransferSessionInvalidate(param1: VideoToolbox.VTPixelTransferSession): void;
/**
 * @paramLabel _
 * @paramLabel from
 * @paramLabel to
 */
export function VTPixelTransferSessionTransferImage(param1: VideoToolbox.VTPixelTransferSession, from: CoreVideo.CVBuffer, to: CoreVideo.CVBuffer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel key
 * @paramLabel allocator
 * @paramLabel valueOut
 */
export function VTSessionCopyProperty(param1: AnyObject, key: CoreFoundation.CFString, allocator: CoreFoundation.CFAllocator, valueOut: Swift.UnsafeMutableRawPointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel allocator
 * @paramLabel dictionaryOut
 */
export function VTSessionCopySerializableProperties(param1: AnyObject, allocator: CoreFoundation.CFAllocator, dictionaryOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel supportedPropertyDictionaryOut
 */
export function VTSessionCopySupportedPropertyDictionary(param1: AnyObject, supportedPropertyDictionaryOut: Swift.UnsafeMutablePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel propertyDictionary
 */
export function VTSessionSetProperties(param1: AnyObject, propertyDictionary: CoreFoundation.CFDictionary): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel key
 * @paramLabel value
 */
export function VTSessionSetProperty(param1: AnyObject, key: CoreFoundation.CFString, value: AnyObject): Swift.Int32;
export var kVTAllocationFailedErr: Swift.Int32
export var kVTAlphaChannelMode_PremultipliedAlpha: CoreFoundation.CFString
export var kVTAlphaChannelMode_StraightAlpha: CoreFoundation.CFString
export var kVTColorCorrectionImageRotationFailedErr: Swift.Int32
export var kVTColorCorrectionPixelTransferFailedErr: Swift.Int32
export var kVTColorSyncTransformConvertFailedErr: Swift.Int32
export var kVTCompressionPropertyKey_AllowFrameReordering: CoreFoundation.CFString
export var kVTCompressionPropertyKey_AllowOpenGOP: CoreFoundation.CFString
export var kVTCompressionPropertyKey_AllowTemporalCompression: CoreFoundation.CFString
export var kVTCompressionPropertyKey_AlphaChannelMode: CoreFoundation.CFString
export var kVTCompressionPropertyKey_AspectRatio16x9: CoreFoundation.CFString
export var kVTCompressionPropertyKey_AverageBitRate: CoreFoundation.CFString
export var kVTCompressionPropertyKey_BaseLayerBitRateFraction: CoreFoundation.CFString
export var kVTCompressionPropertyKey_BaseLayerFrameRate: CoreFoundation.CFString
export var kVTCompressionPropertyKey_BaseLayerFrameRateFraction: CoreFoundation.CFString
export var kVTCompressionPropertyKey_CleanAperture: CoreFoundation.CFString
export var kVTCompressionPropertyKey_ColorPrimaries: CoreFoundation.CFString
export var kVTCompressionPropertyKey_ConstantBitRate: CoreFoundation.CFString
export var kVTCompressionPropertyKey_ContentLightLevelInfo: CoreFoundation.CFString
export var kVTCompressionPropertyKey_DataRateLimits: CoreFoundation.CFString
export var kVTCompressionPropertyKey_Depth: CoreFoundation.CFString
export var kVTCompressionPropertyKey_EnableLTR: CoreFoundation.CFString
export var kVTCompressionPropertyKey_EncoderID: CoreFoundation.CFString
export var kVTCompressionPropertyKey_EstimatedAverageBytesPerFrame: CoreFoundation.CFString
export var kVTCompressionPropertyKey_ExpectedDuration: CoreFoundation.CFString
export var kVTCompressionPropertyKey_ExpectedFrameRate: CoreFoundation.CFString
export var kVTCompressionPropertyKey_FieldCount: CoreFoundation.CFString
export var kVTCompressionPropertyKey_FieldDetail: CoreFoundation.CFString
export var kVTCompressionPropertyKey_GammaLevel: CoreFoundation.CFString
export var kVTCompressionPropertyKey_H264EntropyMode: CoreFoundation.CFString
export var kVTCompressionPropertyKey_HDRMetadataInsertionMode: CoreFoundation.CFString
export var kVTCompressionPropertyKey_ICCProfile: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MasteringDisplayColorVolume: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MaxAllowedFrameQP: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MaxFrameDelayCount: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MaxH264SliceBytes: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MaxKeyFrameInterval: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MaxKeyFrameIntervalDuration: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MaximizePowerEfficiency: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MinAllowedFrameQP: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MoreFramesAfterEnd: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MoreFramesBeforeStart: CoreFoundation.CFString
export var kVTCompressionPropertyKey_MultiPassStorage: CoreFoundation.CFString
export var kVTCompressionPropertyKey_NumberOfPendingFrames: CoreFoundation.CFString
export var kVTCompressionPropertyKey_OutputBitDepth: CoreFoundation.CFString
export var kVTCompressionPropertyKey_PixelAspectRatio: CoreFoundation.CFString
export var kVTCompressionPropertyKey_PixelBufferPoolIsShared: CoreFoundation.CFString
export var kVTCompressionPropertyKey_PixelTransferProperties: CoreFoundation.CFString
export var kVTCompressionPropertyKey_PreserveAlphaChannel: CoreFoundation.CFString
export var kVTCompressionPropertyKey_PreserveDynamicHDRMetadata: CoreFoundation.CFString
export var kVTCompressionPropertyKey_PrioritizeEncodingSpeedOverQuality: CoreFoundation.CFString
export var kVTCompressionPropertyKey_ProfileLevel: CoreFoundation.CFString
export var kVTCompressionPropertyKey_ProgressiveScan: CoreFoundation.CFString
export var kVTCompressionPropertyKey_Quality: CoreFoundation.CFString
export var kVTCompressionPropertyKey_RealTime: CoreFoundation.CFString
export var kVTCompressionPropertyKey_ReferenceBufferCount: CoreFoundation.CFString
export var kVTCompressionPropertyKey_SourceFrameCount: CoreFoundation.CFString
export var kVTCompressionPropertyKey_SupportsBaseFrameQP: CoreFoundation.CFString
export var kVTCompressionPropertyKey_TargetQualityForAlpha: CoreFoundation.CFString
export var kVTCompressionPropertyKey_TransferFunction: CoreFoundation.CFString
export var kVTCompressionPropertyKey_UsingGPURegistryID: CoreFoundation.CFString
export var kVTCompressionPropertyKey_VideoEncoderPixelBufferAttributes: CoreFoundation.CFString
export var kVTCompressionPropertyKey_YCbCrMatrix: CoreFoundation.CFString
export var kVTCouldNotCreateColorCorrectionDataErr: Swift.Int32
export var kVTCouldNotCreateInstanceErr: Swift.Int32
export var kVTCouldNotFindTemporalFilterErr: Swift.Int32
export var kVTCouldNotFindVideoDecoderErr: Swift.Int32
export var kVTCouldNotFindVideoEncoderErr: Swift.Int32
export var kVTDecompressionPropertyKey_ContentHasInterframeDependencies: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_DeinterlaceMode: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_FieldMode: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_MaxOutputPresentationTimeStampOfFramesBeingDecoded: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_MaximizePowerEfficiency: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_MinOutputPresentationTimeStampOfFramesBeingDecoded: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_NumberOfFramesBeingDecoded: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_OnlyTheseFrames: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_OutputPoolRequestedMinimumBufferCount: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_PixelBufferPool: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_PixelBufferPoolIsShared: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_PixelFormatsWithReducedResolutionSupport: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_PixelTransferProperties: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_PropagatePerFrameHDRDisplayMetadata: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_RealTime: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_ReducedCoefficientDecode: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_ReducedFrameDelivery: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_ReducedResolutionDecode: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_SuggestedQualityOfServiceTiers: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_SupportedPixelFormatsOrderedByPerformance: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_SupportedPixelFormatsOrderedByQuality: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_ThreadCount: CoreFoundation.CFString
export var kVTDecompressionPropertyKey_UsingGPURegistryID: CoreFoundation.CFString
export var kVTDecompressionProperty_DeinterlaceMode_Temporal: CoreFoundation.CFString
export var kVTDecompressionProperty_DeinterlaceMode_VerticalFilter: CoreFoundation.CFString
export var kVTDecompressionProperty_FieldMode_BothFields: CoreFoundation.CFString
export var kVTDecompressionProperty_FieldMode_BottomFieldOnly: CoreFoundation.CFString
export var kVTDecompressionProperty_FieldMode_DeinterlaceFields: CoreFoundation.CFString
export var kVTDecompressionProperty_FieldMode_SingleField: CoreFoundation.CFString
export var kVTDecompressionProperty_FieldMode_TopFieldOnly: CoreFoundation.CFString
export var kVTDecompressionProperty_OnlyTheseFrames_AllFrames: CoreFoundation.CFString
export var kVTDecompressionProperty_OnlyTheseFrames_IFrames: CoreFoundation.CFString
export var kVTDecompressionProperty_OnlyTheseFrames_KeyFrames: CoreFoundation.CFString
export var kVTDecompressionProperty_OnlyTheseFrames_NonDroppableFrames: CoreFoundation.CFString
export var kVTDecompressionProperty_TemporalLevelLimit: CoreFoundation.CFString
export var kVTDecompressionResolutionKey_Height: CoreFoundation.CFString
export var kVTDecompressionResolutionKey_Width: CoreFoundation.CFString
export var kVTDownsamplingMode_Average: CoreFoundation.CFString
export var kVTDownsamplingMode_Decimate: CoreFoundation.CFString
export var kVTEncodeFrameOptionKey_AcknowledgedLTRTokens: CoreFoundation.CFString
export var kVTEncodeFrameOptionKey_BaseFrameQP: CoreFoundation.CFString
export var kVTEncodeFrameOptionKey_ForceKeyFrame: CoreFoundation.CFString
export var kVTEncodeFrameOptionKey_ForceLTRRefresh: CoreFoundation.CFString
export var kVTFormatDescriptionChangeNotSupportedErr: Swift.Int32
export var kVTFrameSiloInvalidTimeRangeErr: Swift.Int32
export var kVTFrameSiloInvalidTimeStampErr: Swift.Int32
export var kVTH264EntropyMode_CABAC: CoreFoundation.CFString
export var kVTH264EntropyMode_CAVLC: CoreFoundation.CFString
export var kVTHDRMetadataInsertionMode_Auto: CoreFoundation.CFString
export var kVTHDRMetadataInsertionMode_None: CoreFoundation.CFString
export var kVTImageRotationNotSupportedErr: Swift.Int32
export var kVTInsufficientSourceColorDataErr: Swift.Int32
export var kVTInvalidSessionErr: Swift.Int32
export var kVTMultiPassStorageCreationOption_DoNotDelete: CoreFoundation.CFString
export var kVTMultiPassStorageIdentifierMismatchErr: Swift.Int32
export var kVTMultiPassStorageInvalidErr: Swift.Int32
export var kVTParameterErr: Swift.Int32
export var kVTPixelRotationNotSupportedErr: Swift.Int32
export var kVTPixelRotationPropertyKey_FlipHorizontalOrientation: CoreFoundation.CFString
export var kVTPixelRotationPropertyKey_FlipVerticalOrientation: CoreFoundation.CFString
export var kVTPixelRotationPropertyKey_Rotation: CoreFoundation.CFString
export var kVTPixelTransferNotPermittedErr: Swift.Int32
export var kVTPixelTransferNotSupportedErr: Swift.Int32
export var kVTPixelTransferPropertyKey_DestinationCleanAperture: CoreFoundation.CFString
export var kVTPixelTransferPropertyKey_DestinationColorPrimaries: CoreFoundation.CFString
export var kVTPixelTransferPropertyKey_DestinationICCProfile: CoreFoundation.CFString
export var kVTPixelTransferPropertyKey_DestinationPixelAspectRatio: CoreFoundation.CFString
export var kVTPixelTransferPropertyKey_DestinationTransferFunction: CoreFoundation.CFString
export var kVTPixelTransferPropertyKey_DestinationYCbCrMatrix: CoreFoundation.CFString
export var kVTPixelTransferPropertyKey_DownsamplingMode: CoreFoundation.CFString
export var kVTPixelTransferPropertyKey_RealTime: CoreFoundation.CFString
export var kVTPixelTransferPropertyKey_ScalingMode: CoreFoundation.CFString
export var kVTProfileLevel_H263_Profile0_Level10: CoreFoundation.CFString
export var kVTProfileLevel_H263_Profile0_Level45: CoreFoundation.CFString
export var kVTProfileLevel_H263_Profile3_Level45: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_1_3: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_3_0: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_3_1: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_3_2: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_4_0: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_4_1: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_4_2: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_5_0: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_5_1: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_5_2: CoreFoundation.CFString
export var kVTProfileLevel_H264_Baseline_AutoLevel: CoreFoundation.CFString
export var kVTProfileLevel_H264_ConstrainedBaseline_AutoLevel: CoreFoundation.CFString
export var kVTProfileLevel_H264_ConstrainedHigh_AutoLevel: CoreFoundation.CFString
export var kVTProfileLevel_H264_Extended_5_0: CoreFoundation.CFString
export var kVTProfileLevel_H264_Extended_AutoLevel: CoreFoundation.CFString
export var kVTProfileLevel_H264_High_3_0: CoreFoundation.CFString
export var kVTProfileLevel_H264_High_3_1: CoreFoundation.CFString
export var kVTProfileLevel_H264_High_3_2: CoreFoundation.CFString
export var kVTProfileLevel_H264_High_4_0: CoreFoundation.CFString
export var kVTProfileLevel_H264_High_4_1: CoreFoundation.CFString
export var kVTProfileLevel_H264_High_4_2: CoreFoundation.CFString
export var kVTProfileLevel_H264_High_5_0: CoreFoundation.CFString
export var kVTProfileLevel_H264_High_5_1: CoreFoundation.CFString
export var kVTProfileLevel_H264_High_5_2: CoreFoundation.CFString
export var kVTProfileLevel_H264_High_AutoLevel: CoreFoundation.CFString
export var kVTProfileLevel_H264_Main_3_0: CoreFoundation.CFString
export var kVTProfileLevel_H264_Main_3_1: CoreFoundation.CFString
export var kVTProfileLevel_H264_Main_3_2: CoreFoundation.CFString
export var kVTProfileLevel_H264_Main_4_0: CoreFoundation.CFString
export var kVTProfileLevel_H264_Main_4_1: CoreFoundation.CFString
export var kVTProfileLevel_H264_Main_4_2: CoreFoundation.CFString
export var kVTProfileLevel_H264_Main_5_0: CoreFoundation.CFString
export var kVTProfileLevel_H264_Main_5_1: CoreFoundation.CFString
export var kVTProfileLevel_H264_Main_5_2: CoreFoundation.CFString
export var kVTProfileLevel_H264_Main_AutoLevel: CoreFoundation.CFString
export var kVTProfileLevel_HEVC_Main10_AutoLevel: CoreFoundation.CFString
export var kVTProfileLevel_HEVC_Main42210_AutoLevel: CoreFoundation.CFString
export var kVTProfileLevel_HEVC_Main_AutoLevel: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_AdvancedSimple_L0: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_AdvancedSimple_L1: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_AdvancedSimple_L2: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_AdvancedSimple_L3: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_AdvancedSimple_L4: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_Main_L2: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_Main_L3: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_Main_L4: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_Simple_L0: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_Simple_L1: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_Simple_L2: CoreFoundation.CFString
export var kVTProfileLevel_MP4V_Simple_L3: CoreFoundation.CFString
export var kVTPropertyDocumentationKey: CoreFoundation.CFString
export var kVTPropertyNotSupportedErr: Swift.Int32
export var kVTPropertyReadOnlyErr: Swift.Int32
export var kVTPropertyReadWriteStatusKey: CoreFoundation.CFString
export var kVTPropertyReadWriteStatus_ReadOnly: CoreFoundation.CFString
export var kVTPropertyReadWriteStatus_ReadWrite: CoreFoundation.CFString
export var kVTPropertyShouldBeSerializedKey: CoreFoundation.CFString
export var kVTPropertySupportedValueListKey: CoreFoundation.CFString
export var kVTPropertySupportedValueMaximumKey: CoreFoundation.CFString
export var kVTPropertySupportedValueMinimumKey: CoreFoundation.CFString
export var kVTPropertyTypeKey: CoreFoundation.CFString
export var kVTPropertyType_Boolean: CoreFoundation.CFString
export var kVTPropertyType_Enumeration: CoreFoundation.CFString
export var kVTPropertyType_Number: CoreFoundation.CFString
export var kVTRotation_0: CoreFoundation.CFString
export var kVTRotation_180: CoreFoundation.CFString
export var kVTRotation_CCW90: CoreFoundation.CFString
export var kVTRotation_CW90: CoreFoundation.CFString
export var kVTSampleAttachmentKey_RequireLTRAcknowledgementToken: CoreFoundation.CFString
export var kVTScalingMode_CropSourceToCleanAperture: CoreFoundation.CFString
export var kVTScalingMode_Letterbox: CoreFoundation.CFString
export var kVTScalingMode_Normal: CoreFoundation.CFString
export var kVTScalingMode_Trim: CoreFoundation.CFString
export var kVTSessionMalfunctionErr: Swift.Int32
export var kVTUnlimitedFrameDelayCount: Swift.Int
export var kVTVideoDecoderAuthorizationErr: Swift.Int32
export var kVTVideoDecoderBadDataErr: Swift.Int32
export var kVTVideoDecoderCallbackMessagingErr: Swift.Int32
export var kVTVideoDecoderMalfunctionErr: Swift.Int32
export var kVTVideoDecoderNeedsRosettaErr: Swift.Int32
export var kVTVideoDecoderNotAvailableNowErr: Swift.Int32
export var kVTVideoDecoderReferenceMissingErr: Swift.Int32
export var kVTVideoDecoderRemovedErr: Swift.Int32
export var kVTVideoDecoderSpecification_PreferredDecoderGPURegistryID: CoreFoundation.CFString
export var kVTVideoDecoderSpecification_RequiredDecoderGPURegistryID: CoreFoundation.CFString
export var kVTVideoDecoderUnknownErr: Swift.Int32
export var kVTVideoDecoderUnsupportedDataFormatErr: Swift.Int32
export var kVTVideoEncoderAuthorizationErr: Swift.Int32
export var kVTVideoEncoderListOption_IncludeStandardDefinitionDVEncoders: CoreFoundation.CFString
export var kVTVideoEncoderList_CodecName: CoreFoundation.CFString
export var kVTVideoEncoderList_CodecType: CoreFoundation.CFString
export var kVTVideoEncoderList_DisplayName: CoreFoundation.CFString
export var kVTVideoEncoderList_EncoderID: CoreFoundation.CFString
export var kVTVideoEncoderList_EncoderName: CoreFoundation.CFString
export var kVTVideoEncoderList_GPURegistryID: CoreFoundation.CFString
export var kVTVideoEncoderList_InstanceLimit: CoreFoundation.CFString
export var kVTVideoEncoderList_IsHardwareAccelerated: CoreFoundation.CFString
export var kVTVideoEncoderList_PerformanceRating: CoreFoundation.CFString
export var kVTVideoEncoderList_QualityRating: CoreFoundation.CFString
export var kVTVideoEncoderList_SupportedSelectionProperties: CoreFoundation.CFString
export var kVTVideoEncoderList_SupportsFrameReordering: CoreFoundation.CFString
export var kVTVideoEncoderMalfunctionErr: Swift.Int32
export var kVTVideoEncoderNeedsRosettaErr: Swift.Int32
export var kVTVideoEncoderNotAvailableNowErr: Swift.Int32
export var kVTVideoEncoderSpecification_EnableLowLatencyRateControl: CoreFoundation.CFString
export var kVTVideoEncoderSpecification_EncoderID: CoreFoundation.CFString
export var kVTVideoEncoderSpecification_PreferredEncoderGPURegistryID: CoreFoundation.CFString
export var kVTVideoEncoderSpecification_RequiredEncoderGPURegistryID: CoreFoundation.CFString
export var VT_SUPPORT_COLORSYNC_PIXEL_TRANSFER: Swift.Bool