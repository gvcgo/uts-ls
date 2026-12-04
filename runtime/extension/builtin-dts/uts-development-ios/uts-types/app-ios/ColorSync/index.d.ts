export * from "./ColorSyncTransform"
export * from "./ColorSyncProfile"
export * from "./ColorSyncMutableProfile"
export * from "./ColorSyncMD5"
export * from "./ColorSyncDataDepth"
export * from "./ColorSyncAlphaInfo"

import * as ColorSync from 'ColorSync';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncCreateCodeFragment(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFDictionary): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncIterateInstalledProfiles(param1: (param0: [CoreFoundation.CFDictionary, Swift.UnsafeMutableRawPointer])=> Swift.Bool, param2: Swift.UnsafeMutablePointer<Swift.UInt32>, param3: Swift.UnsafeMutableRawPointer, param4: Swift.UnsafeMutablePointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileContainsTag(param1: ColorSync.ColorSyncProfile, param2: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileCopyData(param1: ColorSync.ColorSyncProfile, param2: Swift.UnsafeMutablePointer): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ColorSyncProfileCopyDescriptionString(param1: ColorSync.ColorSyncProfile): Swift.Unmanaged<CoreFoundation.CFString>;
/**
 * @paramLabel _
 */
export function ColorSyncProfileCopyHeader(param1: ColorSync.ColorSyncProfile): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileCopyTag(param1: ColorSync.ColorSyncProfile, param2: CoreFoundation.CFString): Swift.Unmanaged<CoreFoundation.CFData>;
/**
 * @paramLabel _
 */
export function ColorSyncProfileCopyTagSignatures(param1: ColorSync.ColorSyncProfile): Swift.Unmanaged<CoreFoundation.CFArray>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileCreate(param1: CoreFoundation.CFData, param2: Swift.UnsafeMutablePointer): Swift.Unmanaged<ColorSync.ColorSyncProfile>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileCreateLink(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFDictionary): Swift.Unmanaged<ColorSync.ColorSyncProfile>;
export function ColorSyncProfileCreateMutable(): Swift.Unmanaged<ColorSync.ColorSyncMutableProfile>;
/**
 * @paramLabel _
 */
export function ColorSyncProfileCreateMutableCopy(param1: ColorSync.ColorSyncProfile): Swift.Unmanaged<ColorSync.ColorSyncMutableProfile>;
/**
 * @paramLabel _
 */
export function ColorSyncProfileCreateWithName(param1: CoreFoundation.CFString): Swift.Unmanaged<ColorSync.ColorSyncProfile>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileCreateWithURL(param1: CoreFoundation.CFURL, param2: Swift.UnsafeMutablePointer): Swift.Unmanaged<ColorSync.ColorSyncProfile>;
/**
 * @paramLabel _
 */
export function ColorSyncProfileGetMD5(param1: ColorSync.ColorSyncProfile): ColorSync.ColorSyncMD5;
export function ColorSyncProfileGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileGetURL(param1: ColorSync.ColorSyncProfile, param2: Swift.UnsafeMutablePointer): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ColorSyncProfileIsHLGBased(param1: ColorSync.ColorSyncProfile): Swift.Bool;
/**
 * @paramLabel _
 */
export function ColorSyncProfileIsMatrixBased(param1: ColorSync.ColorSyncProfile): Swift.Bool;
/**
 * @paramLabel _
 */
export function ColorSyncProfileIsPQBased(param1: ColorSync.ColorSyncProfile): Swift.Bool;
/**
 * @paramLabel _
 */
export function ColorSyncProfileIsWideGamut(param1: ColorSync.ColorSyncProfile): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileRemoveTag(param1: ColorSync.ColorSyncMutableProfile, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileSetHeader(param1: ColorSync.ColorSyncMutableProfile, param2: CoreFoundation.CFData): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileSetTag(param1: ColorSync.ColorSyncMutableProfile, param2: CoreFoundation.CFString, param3: CoreFoundation.CFData): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncProfileVerify(param1: ColorSync.ColorSyncProfile, param2: Swift.UnsafeMutablePointer, param3: Swift.UnsafeMutablePointer): Swift.Bool;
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
export function ColorSyncTransformConvert(param1: ColorSync.ColorSyncTransform, param2: Swift.Int, param3: Swift.Int, param4: Swift.UnsafeMutableRawPointer, param5: ColorSync.ColorSyncDataDepth, param6: Swift.UInt32, param7: Swift.Int, param8: Swift.UnsafeRawPointer, param9: ColorSync.ColorSyncDataDepth, param10: Swift.UInt32, param11: Swift.Int, param12: CoreFoundation.CFDictionary): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncTransformCopyProperty(param1: ColorSync.ColorSyncTransform, param2: CoreFoundation.CFTypeRef, param3: CoreFoundation.CFDictionary): Swift.Unmanaged<AnyObject>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncTransformCreate(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFDictionary): Swift.Unmanaged<ColorSync.ColorSyncTransform>;
/**
 * @paramLabel _
 */
export function ColorSyncTransformGetProfileSequence(param1: ColorSync.ColorSyncTransform): Swift.Unmanaged<CoreFoundation.CFArray>;
export function ColorSyncTransformGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ColorSyncTransformSetProperty(param1: ColorSync.ColorSyncTransform, param2: CoreFoundation.CFTypeRef, param3: AnyObject): void;
export var kColorSync10BitInteger: ColorSync.ColorSyncDataDepth
export var kColorSync16BitFloat: ColorSync.ColorSyncDataDepth
export var kColorSync16BitInteger: ColorSync.ColorSyncDataDepth
export var kColorSync1BitGamut: ColorSync.ColorSyncDataDepth
export var kColorSync32BitFloat: ColorSync.ColorSyncDataDepth
export var kColorSync32BitInteger: ColorSync.ColorSyncDataDepth
export var kColorSync32BitNamedColorIndex: ColorSync.ColorSyncDataDepth
export var kColorSync8BitInteger: ColorSync.ColorSyncDataDepth
export var kColorSyncACESCGLinearProfile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncAdobeRGB1998Profile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncAlphaFirst: ColorSync.ColorSyncAlphaInfo
export var kColorSyncAlphaInfoMask: Swift.Int
export var kColorSyncAlphaLast: ColorSync.ColorSyncAlphaInfo
export var kColorSyncAlphaNone: ColorSync.ColorSyncAlphaInfo
export var kColorSyncAlphaNoneSkipFirst: ColorSync.ColorSyncAlphaInfo
export var kColorSyncAlphaNoneSkipLast: ColorSync.ColorSyncAlphaInfo
export var kColorSyncAlphaPremultipliedFirst: ColorSync.ColorSyncAlphaInfo
export var kColorSyncAlphaPremultipliedLast: ColorSync.ColorSyncAlphaInfo
export var kColorSyncBestQuality: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncBlackPointCompensation: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncByteOrder16Big: Swift.Int
export var kColorSyncByteOrder16Little: Swift.Int
export var kColorSyncByteOrder32Big: Swift.Int
export var kColorSyncByteOrder32Little: Swift.Int
export var kColorSyncByteOrderDefault: Swift.Int
export var kColorSyncByteOrderMask: Swift.Int
export var kColorSyncConversion1DLut: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversion3DLut: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionBPC: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionChannelID: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionGridPoints: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionInpChan: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionMatrix: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionNDLut: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionOutChan: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionParamCurve0: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionParamCurve1: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionParamCurve2: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionParamCurve3: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConversionParamCurve4: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConvertQuality: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncConvertUseExtendedRange: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncDCIP3Profile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncDisplayP3Profile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncDraftQuality: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncExtendedRange: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncFixedPointRange: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncGenericCMYKProfile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncGenericGrayGamma22Profile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncGenericGrayProfile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncGenericLabProfile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncGenericRGBProfile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncGenericXYZProfile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncITUR2020Profile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncITUR709Profile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncNormalQuality: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncPreferredCMM: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncProfile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncProfileCacheSeed: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncProfileClass: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncProfileColorSpace: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncProfileDescription: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncProfileHeader: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncProfileIsValid: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncProfileMD5Digest: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncProfilePCS: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncProfileURL: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncROMMRGBProfile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncRenderingIntent: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncRenderingIntentAbsolute: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncRenderingIntentPerceptual: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncRenderingIntentRelative: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncRenderingIntentSaturation: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncRenderingIntentUseProfileHeader: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSRGBProfile: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigAToB0Tag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigAToB1Tag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigAToB2Tag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigAbstractClass: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigBToA0Tag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigBToA1Tag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigBToA2Tag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigBlueColorantTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigBlueTRCTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigCmykData: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigColorSpaceClass: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigCopyrightTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigDeviceMfgDescTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigDeviceModelDescTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigDisplayClass: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigGamutTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigGrayData: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigGrayTRCTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigGreenColorantTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigGreenTRCTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigInputClass: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigLabData: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigLinkClass: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigMediaBlackPointTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigMediaWhitePointTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigNamedColor2Tag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigNamedColorClass: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigOutputClass: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigPreview0Tag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigPreview1Tag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigPreview2Tag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigProfileDescriptionTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigProfileSequenceDescTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigRedColorantTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigRedTRCTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigRgbData: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigTechnologyTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigViewingCondDescTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigViewingConditionsTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncSigXYZData: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformCodeFragmentMD5: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformCodeFragmentType: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformCreator: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformDeviceToDevice: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformDeviceToPCS: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformDstSpace: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformFullConversionData: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformGamutCheck: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformInfo: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformPCSToDevice: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformPCSToPCS: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformParametricConversionData: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformProfileSequnce: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformSimplifiedConversionData: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformSrcSpace: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncTransformTag: Swift.Unmanaged<CoreFoundation.CFString>
export var kColorSyncWebSafeColorsProfile: Swift.Unmanaged<CoreFoundation.CFString>
export var COLORSYNC_MD5_LENGTH: Swift.Int32
export var icVersion4Number: Swift.Int