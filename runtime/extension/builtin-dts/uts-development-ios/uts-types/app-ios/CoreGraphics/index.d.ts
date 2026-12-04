export * from "./CGPathFillRule"
export * from "./IOSurfaceRef"
export * from "./ColorSyncProfile"
export * from "./CGTextDrawingMode"
export * from "./CGShading"
export * from "./CGPatternTiling"
export * from "./CGPatternCallbacks"
export * from "./CGPattern"
export * from "./CGPathElementType"
export * from "./CGPathElement"
export * from "./CGPathDrawingMode"
export * from "./CGPath"
export * from "./CGPDFTagType"
export * from "./CGPDFTagProperty"
export * from "./CGPDFPage"
export * from "./CGPDFObjectType"
export * from "./CGPDFDocument"
export * from "./CGPDFDataFormat"
export * from "./CGPDFBox"
export * from "./CGPDFAccessPermissions"
export * from "./CGMutablePath"
export * from "./CGLineJoin"
export * from "./CGLineCap"
export * from "./CGLayer"
export * from "./CGInterpolationQuality"
export * from "./CGImagePixelFormatInfo"
export * from "./CGImageByteOrderInfo"
export * from "./CGImageAlphaInfo"
export * from "./CGImage"
export * from "./CGGradientDrawingOptions"
export * from "./CGGradient"
export * from "./CGGlyphDeprecatedEnum"
export * from "./CGFunctionCallbacks"
export * from "./CGFunction"
export * from "./CGFontPostScriptFormat"
export * from "./CGFont"
export * from "./CGError"
export * from "./CGDataProviderSequentialCallbacks"
export * from "./CGDataProviderDirectCallbacks"
export * from "./CGDataProvider"
export * from "./CGDataConsumerCallbacks"
export * from "./CGDataConsumer"
export * from "./CGContext"
export * from "./CGColorSpaceModel"
export * from "./CGColorSpace"
export * from "./CGColorRenderingIntent"
export * from "./CGColorDataFormat"
export * from "./CGColorConversionInfoTransformType"
export * from "./CGColorConversionInfo"
export * from "./CGColor"
export * from "./CGBlendMode"
export * from "./CGBitmapInfo"

import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGAffineTransformConcat(param1: CoreFoundation.CGAffineTransform, param2: CoreFoundation.CGAffineTransform): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGAffineTransformEqualToTransform(param1: CoreFoundation.CGAffineTransform, param2: CoreFoundation.CGAffineTransform): Swift.Bool;
/**
 * The identity transform.
 */
export var CGAffineTransformIdentity: CoreFoundation.CGAffineTransform
/**
 * @paramLabel _
 */
export function CGAffineTransformInvert(param1: CoreFoundation.CGAffineTransform): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 */
export function CGAffineTransformIsIdentity(param1: CoreFoundation.CGAffineTransform): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGAffineTransformMake(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat, param4: CoreGraphics.CGFloat, param5: CoreGraphics.CGFloat, param6: CoreGraphics.CGFloat): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 */
export function CGAffineTransformMakeRotation(param1: CoreGraphics.CGFloat): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGAffineTransformMakeScale(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGAffineTransformMakeTranslation(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGAffineTransformRotate(param1: CoreFoundation.CGAffineTransform, param2: CoreGraphics.CGFloat): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGAffineTransformScale(param1: CoreFoundation.CGAffineTransform, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGAffineTransformTranslate(param1: CoreFoundation.CGAffineTransform, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 */
export function CGColorSpaceCreateCopyWithStandardRange(param1: CoreGraphics.CGColorSpace): CoreGraphics.CGColorSpace;
export function CGColorSpaceCreateDeviceCMYK(): CoreGraphics.CGColorSpace;
export function CGColorSpaceCreateDeviceGray(): CoreGraphics.CGColorSpace;
export function CGColorSpaceCreateDeviceRGB(): CoreGraphics.CGColorSpace;
/**
 * @paramLabel _
 */
export function CGColorSpaceCreateExtended(param1: CoreGraphics.CGColorSpace): CoreGraphics.CGColorSpace;
/**
 * @paramLabel _
 */
export function CGColorSpaceCreateExtendedLinearized(param1: CoreGraphics.CGColorSpace): CoreGraphics.CGColorSpace;
/**
 * @paramLabel _
 */
export function CGColorSpaceCreateLinearized(param1: CoreGraphics.CGColorSpace): CoreGraphics.CGColorSpace;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGColorSpaceCreateWithColorSyncProfile(param1: CoreGraphics.ColorSyncProfile, param2: CoreFoundation.CFDictionary): CoreGraphics.CGColorSpace;
/**
 * @paramLabel _
 */
export function CGColorSpaceIsHLGBased(param1: CoreGraphics.CGColorSpace): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGColorSpaceIsPQBased(param1: CoreGraphics.CGColorSpace): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGColorSpaceUsesExtendedRange(param1: CoreGraphics.CGColorSpace): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGColorSpaceUsesITUR_2100TF(param1: CoreGraphics.CGColorSpace): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGConvertColorDataWithFormat(param1: Swift.Int, param2: Swift.Int, param3: Swift.UnsafeMutableRawPointer, param4: CoreGraphics.CGColorDataFormat, param5: Swift.UnsafeMutableRawPointer, param6: CoreGraphics.CGColorDataFormat, param7: CoreFoundation.CFDictionary): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGErrorSetCallback(param1: CoreGraphics.CGErrorCallback): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayApplyBlock(param1: Swift.OpaquePointer, param2: (param0: [Swift.Int, Swift.OpaquePointer, Swift.UnsafeMutableRawPointer])=> Swift.Bool, param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayGetArray(param1: Swift.OpaquePointer, param2: Swift.Int, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayGetBoolean(param1: Swift.OpaquePointer, param2: Swift.Int, param3: Swift.UnsafeMutablePointer<Swift.UInt8>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGPDFArrayGetCount(param1: Swift.OpaquePointer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayGetDictionary(param1: Swift.OpaquePointer, param2: Swift.Int, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayGetInteger(param1: Swift.OpaquePointer, param2: Swift.Int, param3: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayGetName(param1: Swift.OpaquePointer, param2: Swift.Int, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayGetNull(param1: Swift.OpaquePointer, param2: Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayGetNumber(param1: Swift.OpaquePointer, param2: Swift.Int, param3: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayGetObject(param1: Swift.OpaquePointer, param2: Swift.Int, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayGetStream(param1: Swift.OpaquePointer, param2: Swift.Int, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFArrayGetString(param1: Swift.OpaquePointer, param2: Swift.Int, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGPDFContentStreamCreateWithPage(param1: CoreGraphics.CGPDFPage): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFContentStreamCreateWithStream(param1: Swift.OpaquePointer, param2: Swift.OpaquePointer, param3: Swift.OpaquePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFContentStreamGetResource(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafePointer<Swift.Int8>): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function CGPDFContentStreamGetStreams(param1: Swift.OpaquePointer): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CGPDFContentStreamRelease(param1: Swift.OpaquePointer): void;
/**
 * @paramLabel _
 */
export function CGPDFContentStreamRetain(param1: Swift.OpaquePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFContextBeginTag(param1: CoreGraphics.CGContext, param2: CoreGraphics.CGPDFTagType, param3: CoreFoundation.CFDictionary): void;
/**
 * @paramLabel _
 */
export function CGPDFContextEndTag(param1: CoreGraphics.CGContext): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFContextSetOutline(param1: CoreGraphics.CGContext, param2: CoreFoundation.CFDictionary): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryApplyBlock(param1: Swift.OpaquePointer, param2: (param0: [Swift.UnsafePointer<Swift.Int8>, Swift.OpaquePointer, Swift.UnsafeMutableRawPointer])=> Swift.Bool, param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryApplyFunction(param1: Swift.OpaquePointer, param2: (param0: [Swift.UnsafePointer<Swift.Int8>, Swift.OpaquePointer, Swift.UnsafeMutableRawPointer])=> void, param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryGetArray(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryGetBoolean(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer<Swift.UInt8>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGPDFDictionaryGetCount(param1: Swift.OpaquePointer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryGetDictionary(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryGetInteger(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryGetName(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryGetNumber(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryGetObject(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryGetStream(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFDictionaryGetString(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGPDFObjectGetType(param1: Swift.OpaquePointer): CoreGraphics.CGPDFObjectType;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFObjectGetValue(param1: Swift.OpaquePointer, param2: CoreGraphics.CGPDFObjectType, param3: Swift.UnsafeMutableRawPointer): Swift.Bool;
export function CGPDFOperatorTableCreate(): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function CGPDFOperatorTableRelease(param1: Swift.OpaquePointer): void;
/**
 * @paramLabel _
 */
export function CGPDFOperatorTableRetain(param1: Swift.OpaquePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFOperatorTableSetCallback(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>, param3: (param0: [Swift.OpaquePointer, Swift.UnsafeMutableRawPointer])=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFScannerCreate(param1: Swift.OpaquePointer, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutableRawPointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function CGPDFScannerGetContentStream(param1: Swift.OpaquePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFScannerPopArray(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFScannerPopBoolean(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.UInt8>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFScannerPopDictionary(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFScannerPopInteger(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.Int>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFScannerPopName(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFScannerPopNumber(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFScannerPopObject(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFScannerPopStream(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFScannerPopString(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGPDFScannerRelease(param1: Swift.OpaquePointer): void;
/**
 * @paramLabel _
 */
export function CGPDFScannerRetain(param1: Swift.OpaquePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function CGPDFScannerScan(param1: Swift.OpaquePointer): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGPDFScannerStop(param1: Swift.OpaquePointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPDFStreamCopyData(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<CoreGraphics.CGPDFDataFormat>): CoreFoundation.CFData;
/**
 * @paramLabel _
 */
export function CGPDFStreamGetDictionary(param1: Swift.OpaquePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function CGPDFStringCopyDate(param1: Swift.OpaquePointer): CoreFoundation.CFDate;
/**
 * @paramLabel _
 */
export function CGPDFStringCopyTextString(param1: Swift.OpaquePointer): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CGPDFStringGetBytePtr(param1: Swift.OpaquePointer): Swift.UnsafePointer<Swift.UInt8>;
/**
 * @paramLabel _
 */
export function CGPDFStringGetLength(param1: Swift.OpaquePointer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPointApplyAffineTransform(param1: CoreFoundation.CGPoint, param2: CoreFoundation.CGAffineTransform): CoreFoundation.CGPoint;
/**
 * @paramLabel _
 */
export function CGPointCreateDictionaryRepresentation(param1: CoreFoundation.CGPoint): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPointEqualToPoint(param1: CoreFoundation.CGPoint, param2: CoreFoundation.CGPoint): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPointMake(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreFoundation.CGPoint;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGPointMakeWithDictionaryRepresentation(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeMutablePointer<CoreFoundation.CGPoint>): Swift.Bool;
export var CGPointZero: CoreFoundation.CGPoint
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectApplyAffineTransform(param1: CoreFoundation.CGRect, param2: CoreFoundation.CGAffineTransform): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectContainsPoint(param1: CoreFoundation.CGRect, param2: CoreFoundation.CGPoint): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectContainsRect(param1: CoreFoundation.CGRect, param2: CoreFoundation.CGRect): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGRectCreateDictionaryRepresentation(param1: CoreFoundation.CGRect): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectEqualToRect(param1: CoreFoundation.CGRect, param2: CoreFoundation.CGRect): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGRectGetHeight(param1: CoreFoundation.CGRect): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CGRectGetMaxX(param1: CoreFoundation.CGRect): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CGRectGetMaxY(param1: CoreFoundation.CGRect): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CGRectGetMidX(param1: CoreFoundation.CGRect): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CGRectGetMidY(param1: CoreFoundation.CGRect): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CGRectGetMinX(param1: CoreFoundation.CGRect): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CGRectGetMinY(param1: CoreFoundation.CGRect): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function CGRectGetWidth(param1: CoreFoundation.CGRect): CoreGraphics.CGFloat;
/**
 * A rectangle that has infinite extent.
 */
export var CGRectInfinite: CoreFoundation.CGRect
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectInset(param1: CoreFoundation.CGRect, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat): CoreFoundation.CGRect;
/**
 * @paramLabel _
 */
export function CGRectIntegral(param1: CoreFoundation.CGRect): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectIntersection(param1: CoreFoundation.CGRect, param2: CoreFoundation.CGRect): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectIntersectsRect(param1: CoreFoundation.CGRect, param2: CoreFoundation.CGRect): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGRectIsEmpty(param1: CoreFoundation.CGRect): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGRectIsInfinite(param1: CoreFoundation.CGRect): Swift.Bool;
/**
 * @paramLabel _
 */
export function CGRectIsNull(param1: CoreFoundation.CGRect): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectMake(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat, param4: CoreGraphics.CGFloat): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectMakeWithDictionaryRepresentation(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>): Swift.Bool;
/**
 * The null rectangle, representing an invalid value.
 */
export var CGRectNull: CoreFoundation.CGRect
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectOffset(param1: CoreFoundation.CGRect, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat): CoreFoundation.CGRect;
/**
 * @paramLabel _
 */
export function CGRectStandardize(param1: CoreFoundation.CGRect): CoreFoundation.CGRect;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGRectUnion(param1: CoreFoundation.CGRect, param2: CoreFoundation.CGRect): CoreFoundation.CGRect;
export var CGRectZero: CoreFoundation.CGRect
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGSizeApplyAffineTransform(param1: CoreFoundation.CGSize, param2: CoreFoundation.CGAffineTransform): CoreFoundation.CGSize;
/**
 * @paramLabel _
 */
export function CGSizeCreateDictionaryRepresentation(param1: CoreFoundation.CGSize): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGSizeEqualToSize(param1: CoreFoundation.CGSize, param2: CoreFoundation.CGSize): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGSizeMake(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreFoundation.CGSize;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGSizeMakeWithDictionaryRepresentation(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeMutablePointer<CoreFoundation.CGSize>): Swift.Bool;
export var CGSizeZero: CoreFoundation.CGSize
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CGVectorMake(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreFoundation.CGVector;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function __CGAffineTransformMake(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat, param3: CoreGraphics.CGFloat, param4: CoreGraphics.CGFloat, param5: CoreGraphics.CGFloat, param6: CoreGraphics.CGFloat): CoreFoundation.CGAffineTransform;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __CGPointApplyAffineTransform(param1: CoreFoundation.CGPoint, param2: CoreFoundation.CGAffineTransform): CoreFoundation.CGPoint;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __CGPointEqualToPoint(param1: CoreFoundation.CGPoint, param2: CoreFoundation.CGPoint): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __CGSizeApplyAffineTransform(param1: CoreFoundation.CGSize, param2: CoreFoundation.CGAffineTransform): CoreFoundation.CGSize;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __CGSizeEqualToSize(param1: CoreFoundation.CGSize, param2: CoreFoundation.CGSize): Swift.Bool;
export var kCGBitmapByteOrder16Host: CoreGraphics.CGBitmapInfo
export var kCGBitmapByteOrder32Host: CoreGraphics.CGBitmapInfo
export var kCGColorSpaceExtendedRange: CoreFoundation.CFString
export var kCGFontIndexInvalid: Swift.UInt16
export var kCGFontIndexMax: Swift.UInt16
export var kCGGlyphMax: Swift.UInt16
export var kCGPDFContextAccessPermissions: CoreFoundation.CFString
export var kCGPDFContextAllowsCopying: CoreFoundation.CFString
export var kCGPDFContextAllowsPrinting: CoreFoundation.CFString
export var kCGPDFContextArtBox: CoreFoundation.CFString
export var kCGPDFContextAuthor: CoreFoundation.CFString
export var kCGPDFContextBleedBox: CoreFoundation.CFString
export var kCGPDFContextCreateLinearizedPDF: CoreFoundation.CFString
export var kCGPDFContextCreatePDFA: CoreFoundation.CFString
export var kCGPDFContextCreator: CoreFoundation.CFString
export var kCGPDFContextCropBox: CoreFoundation.CFString
export var kCGPDFContextEncryptionKeyLength: CoreFoundation.CFString
export var kCGPDFContextKeywords: CoreFoundation.CFString
export var kCGPDFContextMediaBox: CoreFoundation.CFString
export var kCGPDFContextOutputIntent: CoreFoundation.CFString
export var kCGPDFContextOutputIntents: CoreFoundation.CFString
export var kCGPDFContextOwnerPassword: CoreFoundation.CFString
export var kCGPDFContextSubject: CoreFoundation.CFString
export var kCGPDFContextTitle: CoreFoundation.CFString
export var kCGPDFContextTrimBox: CoreFoundation.CFString
export var kCGPDFContextUserPassword: CoreFoundation.CFString
export var kCGPDFOutlineChildren: CoreFoundation.CFString
export var kCGPDFOutlineDestination: CoreFoundation.CFString
export var kCGPDFOutlineDestinationRect: CoreFoundation.CFString
export var kCGPDFOutlineTitle: CoreFoundation.CFString
export var kCGPDFXDestinationOutputProfile: CoreFoundation.CFString
export var kCGPDFXInfo: CoreFoundation.CFString
export var kCGPDFXOutputCondition: CoreFoundation.CFString
export var kCGPDFXOutputConditionIdentifier: CoreFoundation.CFString
export var kCGPDFXOutputIntentSubtype: CoreFoundation.CFString
export var kCGPDFXRegistryName: CoreFoundation.CFString
/**
 * @paramLabel _
 */
export function acos(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function asin(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function atan(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function cos(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function sin(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function tan(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function acosh(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function asinh(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function atanh(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function cosh(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function sinh(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function tanh(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function exp(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function exp2(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function expm1(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function log(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function log10(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function log1p(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function log2(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function logb(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function cbrt(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function erf(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function erfc(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function tgamma(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function nearbyint(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function rint(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function atan2(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function hypot(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function pow(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function copysign(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nextafter(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function fdim(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function fmax(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function fmin(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ldexp(param1: CoreGraphics.CGFloat, param2: Swift.Int): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function ilogb(param1: CoreGraphics.CGFloat): Swift.Int;
/**
 * @paramLabel _
 */
export function lgamma(param1: CoreGraphics.CGFloat): [CoreGraphics.CGFloat, Swift.Int];
/**
 * @paramLabel _
 * @paramLabel _
 */
export function remquo(param1: CoreGraphics.CGFloat, param2: CoreGraphics.CGFloat): [CoreGraphics.CGFloat, Swift.Int];
/**
 * @paramLabel _
 */
export function nan(param1: Swift.String): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function j0(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function j1(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function jn(param1: Swift.Int, param2: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function y0(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function y1(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function yn(param1: Swift.Int, param2: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
export var CG_HDR_BT_2100: Swift.Int32