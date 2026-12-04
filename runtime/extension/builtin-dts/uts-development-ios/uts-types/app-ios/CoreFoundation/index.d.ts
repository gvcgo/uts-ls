export * from "./CGFloat"
export * from "./__CFByteOrder"
export * from "./CGVector"
export * from "./CGSize"
export * from "./CGRectEdge"
export * from "./CGRect"
export * from "./CGPoint"
export * from "./CGAffineTransformComponents"
export * from "./CGAffineTransform"
export * from "./CFWriteStream"
export * from "./CFUserNotification"
export * from "./CFUUIDBytes"
export * from "./CFUUID"
export * from "./CFURLPathStyle"
export * from "./CFURLEnumeratorResult"
export * from "./CFURLEnumeratorOptions"
export * from "./CFURLEnumerator"
export * from "./CFURLComponentType"
export * from "./CFURLBookmarkResolutionOptions"
export * from "./CFURLBookmarkCreationOptions"
export * from "./CFURL"
export * from "./CFTreeContext"
export * from "./CFTree"
export * from "./CFTimeZoneNameStyle"
export * from "./CFTimeZone"
export * from "./CFSwappedFloat64"
export * from "./CFSwappedFloat32"
export * from "./CFStringTokenizerTokenType"
export * from "./CFStringTokenizer"
export * from "./CFStringNormalizationForm"
export * from "./CFStringInlineBuffer"
export * from "./CFStringEncodings"
export * from "./CFStringCompareFlags"
export * from "./CFStringBuiltInEncodings"
export * from "./CFString"
export * from "./CFStreamStatus"
export * from "./CFStreamPropertyKey"
export * from "./CFStreamEventType"
export * from "./CFStreamErrorDomain"
export * from "./CFStreamError"
export * from "./CFStreamClientContext"
export * from "./CFSocketSignature"
export * from "./CFSocketError"
export * from "./CFSocketContext"
export * from "./CFSocketCallBackType"
export * from "./CFSocket"
export * from "./CFSetCallBacks"
export * from "./CFSet"
export * from "./CFRunLoopTimerContext"
export * from "./CFRunLoopTimer"
export * from "./CFRunLoopSourceContext1"
export * from "./CFRunLoopSourceContext"
export * from "./CFRunLoopSource"
export * from "./CFRunLoopRunResult"
export * from "./CFRunLoopObserverContext"
export * from "./CFRunLoopObserver"
export * from "./CFRunLoopMode"
export * from "./CFRunLoopActivity"
export * from "./CFRunLoop"
export * from "./CFReadStream"
export * from "./CFRange"
export * from "./CFPropertyListMutabilityOptions"
export * from "./CFPropertyListFormat"
export * from "./CFPlugInInstance"
export * from "./CFPlugIn"
export * from "./CFNumberType"
export * from "./CFNumberFormatterStyle"
export * from "./CFNumberFormatterRoundingMode"
export * from "./CFNumberFormatterPadPosition"
export * from "./CFNumberFormatterOptionFlags"
export * from "./CFNumberFormatterKey"
export * from "./CFNumberFormatter"
export * from "./CFNumber"
export * from "./CFNull"
export * from "./CFNotificationSuspensionBehavior"
export * from "./CFNotificationName"
export * from "./CFNotificationCenter"
export * from "./CFMutableString"
export * from "./CFMutableSet"
export * from "./CFMutableDictionary"
export * from "./CFMutableData"
export * from "./CFMutableCharacterSet"
export * from "./CFMutableBitVector"
export * from "./CFMutableBag"
export * from "./CFMutableAttributedString"
export * from "./CFMutableArray"
export * from "./CFMessagePortContext"
export * from "./CFMessagePort"
export * from "./CFMachPortContext"
export * from "./CFMachPort"
export * from "./CFLocaleLanguageDirection"
export * from "./CFLocaleKey"
export * from "./CFLocaleIdentifier"
export * from "./CFLocale"
export * from "./CFISO8601DateFormatOptions"
export * from "./CFGregorianUnits"
export * from "./CFGregorianUnitFlags"
export * from "./CFGregorianDate"
export * from "./CFFileSecurityClearOptions"
export * from "./CFFileSecurity"
export * from "./CFFileDescriptorContext"
export * from "./CFFileDescriptor"
export * from "./CFError"
export * from "./CFDictionaryValueCallBacks"
export * from "./CFDictionaryKeyCallBacks"
export * from "./CFDictionary"
export * from "./CFDateFormatterStyle"
export * from "./CFDateFormatterKey"
export * from "./CFDateFormatter"
export * from "./CFDate"
export * from "./CFDataSearchFlags"
export * from "./CFData"
export * from "./CFComparisonResult"
export * from "./CFCharacterSetPredefinedSet"
export * from "./CFCharacterSet"
export * from "./CFCalendarUnit"
export * from "./CFCalendarIdentifier"
export * from "./CFCalendar"
export * from "./CFBundle"
export * from "./CFBoolean"
export * from "./CFBitVector"
export * from "./CFBinaryHeapCompareContext"
export * from "./CFBinaryHeapCallBacks"
export * from "./CFBinaryHeap"
export * from "./CFBagCallBacks"
export * from "./CFBag"
export * from "./CFAttributedString"
export * from "./CFArrayCallBacks"
export * from "./CFArray"
export * from "./CFAllocatorContext"
export * from "./CFAllocator"

import * as Dispatch from 'Dispatch';
import * as Darwin from 'Darwin';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAbsoluteTimeAddGregorianUnits(param1: Swift.Double, param2: CoreFoundation.CFTimeZone, param3: CoreFoundation.CFGregorianUnits): Swift.Double;
export function CFAbsoluteTimeGetCurrent(): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFAbsoluteTimeGetDayOfWeek(param1: Swift.Double, param2: CoreFoundation.CFTimeZone): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFAbsoluteTimeGetDayOfYear(param1: Swift.Double, param2: CoreFoundation.CFTimeZone): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAbsoluteTimeGetDifferenceAsGregorianUnits(param1: Swift.Double, param2: Swift.Double, param3: CoreFoundation.CFTimeZone, param4: Swift.UInt): CoreFoundation.CFGregorianUnits;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFAbsoluteTimeGetGregorianDate(param1: Swift.Double, param2: CoreFoundation.CFTimeZone): CoreFoundation.CFGregorianDate;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFAbsoluteTimeGetWeekOfYear(param1: Swift.Double, param2: CoreFoundation.CFTimeZone): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAllocatorAllocate(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.UInt): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFAllocatorCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFAllocatorDeallocate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFAllocatorGetContext(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
export function CFAllocatorGetDefault(): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAllocatorGetPreferredSizeForSize(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.UInt): Swift.Int;
export function CFAllocatorGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAllocatorReallocate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutableRawPointer, param3: Swift.Int, param4: Swift.UInt): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 */
export function CFAllocatorSetDefault(param1: CoreFoundation.CFAllocator): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayAppendArray(param1: CoreFoundation.CFMutableArray, param2: CoreFoundation.CFArray, param3: CoreFoundation.CFRange): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayAppendValue(param1: CoreFoundation.CFMutableArray, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayApplyFunction(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFRange, param3: , param4: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayBSearchValues(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFRange, param3: Swift.UnsafeRawPointer, param4: CoreFoundation.CFComparatorFunction, param5: Swift.UnsafeMutableRawPointer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayContainsValue(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFRange, param3: Swift.UnsafeRawPointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int, param4: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFArray): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayCreateMutable(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFMutableArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayCreateMutableCopy(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFArray): CoreFoundation.CFMutableArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayExchangeValuesAtIndices(param1: CoreFoundation.CFMutableArray, param2: Swift.Int, param3: Swift.Int): void;
/**
 * @paramLabel _
 */
export function CFArrayGetCount(param1: CoreFoundation.CFArray): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayGetCountOfValue(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFRange, param3: Swift.UnsafeRawPointer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayGetFirstIndexOfValue(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFRange, param3: Swift.UnsafeRawPointer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayGetLastIndexOfValue(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFRange, param3: Swift.UnsafeRawPointer): Swift.Int;
export function CFArrayGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayGetValueAtIndex(param1: CoreFoundation.CFArray, param2: Swift.Int): Swift.UnsafeRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayGetValues(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayInsertValueAtIndex(param1: CoreFoundation.CFMutableArray, param2: Swift.Int, param3: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 */
export function CFArrayRemoveAllValues(param1: CoreFoundation.CFMutableArray): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayRemoveValueAtIndex(param1: CoreFoundation.CFMutableArray, param2: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArrayReplaceValues(param1: CoreFoundation.CFMutableArray, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArraySetValueAtIndex(param1: CoreFoundation.CFMutableArray, param2: Swift.Int, param3: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFArraySortValues(param1: CoreFoundation.CFMutableArray, param2: CoreFoundation.CFRange, param3: CoreFoundation.CFComparatorFunction, param4: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 */
export function CFAttributedStringBeginEditing(param1: CoreFoundation.CFMutableAttributedString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFDictionary): CoreFoundation.CFAttributedString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFAttributedString): CoreFoundation.CFAttributedString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringCreateMutable(param1: CoreFoundation.CFAllocator, param2: Swift.Int): CoreFoundation.CFMutableAttributedString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringCreateMutableCopy(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFAttributedString): CoreFoundation.CFMutableAttributedString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringCreateWithSubstring(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFAttributedString, param3: CoreFoundation.CFRange): CoreFoundation.CFAttributedString;
/**
 * @paramLabel _
 */
export function CFAttributedStringEndEditing(param1: CoreFoundation.CFMutableAttributedString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringGetAttribute(param1: CoreFoundation.CFAttributedString, param2: Swift.Int, param3: CoreFoundation.CFString, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFTypeRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringGetAttributeAndLongestEffectiveRange(param1: CoreFoundation.CFAttributedString, param2: Swift.Int, param3: CoreFoundation.CFString, param4: CoreFoundation.CFRange, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFTypeRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringGetAttributes(param1: CoreFoundation.CFAttributedString, param2: Swift.Int, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringGetAttributesAndLongestEffectiveRange(param1: CoreFoundation.CFAttributedString, param2: Swift.Int, param3: CoreFoundation.CFRange, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 */
export function CFAttributedStringGetLength(param1: CoreFoundation.CFAttributedString): Swift.Int;
/**
 * @paramLabel _
 */
export function CFAttributedStringGetMutableString(param1: CoreFoundation.CFMutableAttributedString): CoreFoundation.CFMutableString;
/**
 * @paramLabel _
 */
export function CFAttributedStringGetString(param1: CoreFoundation.CFAttributedString): CoreFoundation.CFString;
export function CFAttributedStringGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringRemoveAttribute(param1: CoreFoundation.CFMutableAttributedString, param2: CoreFoundation.CFRange, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringReplaceAttributedString(param1: CoreFoundation.CFMutableAttributedString, param2: CoreFoundation.CFRange, param3: CoreFoundation.CFAttributedString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringReplaceString(param1: CoreFoundation.CFMutableAttributedString, param2: CoreFoundation.CFRange, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringSetAttribute(param1: CoreFoundation.CFMutableAttributedString, param2: CoreFoundation.CFRange, param3: CoreFoundation.CFString, param4: CoreFoundation.CFTypeRef): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFAttributedStringSetAttributes(param1: CoreFoundation.CFMutableAttributedString, param2: CoreFoundation.CFRange, param3: CoreFoundation.CFDictionary, param4: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagAddValue(param1: CoreFoundation.CFMutableBag, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagApplyFunction(param1: CoreFoundation.CFBag, param2: , param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagContainsValue(param1: CoreFoundation.CFBag, param2: Swift.UnsafeRawPointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int, param4: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFBag;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFBag): CoreFoundation.CFBag;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagCreateMutable(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFMutableBag;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagCreateMutableCopy(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFBag): CoreFoundation.CFMutableBag;
/**
 * @paramLabel _
 */
export function CFBagGetCount(param1: CoreFoundation.CFBag): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagGetCountOfValue(param1: CoreFoundation.CFBag, param2: Swift.UnsafeRawPointer): Swift.Int;
export function CFBagGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagGetValue(param1: CoreFoundation.CFBag, param2: Swift.UnsafeRawPointer): Swift.UnsafeRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagGetValueIfPresent(param1: CoreFoundation.CFBag, param2: Swift.UnsafeRawPointer, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagGetValues(param1: CoreFoundation.CFBag, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFBagRemoveAllValues(param1: CoreFoundation.CFMutableBag): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagRemoveValue(param1: CoreFoundation.CFMutableBag, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagReplaceValue(param1: CoreFoundation.CFMutableBag, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBagSetValue(param1: CoreFoundation.CFMutableBag, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBinaryHeapAddValue(param1: CoreFoundation.CFBinaryHeap, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBinaryHeapApplyFunction(param1: CoreFoundation.CFBinaryHeap, param2: , param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBinaryHeapContainsValue(param1: CoreFoundation.CFBinaryHeap, param2: Swift.UnsafeRawPointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBinaryHeapCreate(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFBinaryHeap;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBinaryHeapCreateCopy(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFBinaryHeap): CoreFoundation.CFBinaryHeap;
/**
 * @paramLabel _
 */
export function CFBinaryHeapGetCount(param1: CoreFoundation.CFBinaryHeap): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBinaryHeapGetCountOfValue(param1: CoreFoundation.CFBinaryHeap, param2: Swift.UnsafeRawPointer): Swift.Int;
/**
 * @paramLabel _
 */
export function CFBinaryHeapGetMinimum(param1: CoreFoundation.CFBinaryHeap): Swift.UnsafeRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBinaryHeapGetMinimumIfPresent(param1: CoreFoundation.CFBinaryHeap, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
export function CFBinaryHeapGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBinaryHeapGetValues(param1: CoreFoundation.CFBinaryHeap, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFBinaryHeapRemoveAllValues(param1: CoreFoundation.CFBinaryHeap): void;
/**
 * @paramLabel _
 */
export function CFBinaryHeapRemoveMinimumValue(param1: CoreFoundation.CFBinaryHeap): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorContainsBit(param1: CoreFoundation.CFBitVector, param2: CoreFoundation.CFRange, param3: Swift.UInt32): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int): CoreFoundation.CFBitVector;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFBitVector): CoreFoundation.CFBitVector;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorCreateMutable(param1: CoreFoundation.CFAllocator, param2: Swift.Int): CoreFoundation.CFMutableBitVector;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorCreateMutableCopy(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFBitVector): CoreFoundation.CFMutableBitVector;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorFlipBitAtIndex(param1: CoreFoundation.CFMutableBitVector, param2: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorFlipBits(param1: CoreFoundation.CFMutableBitVector, param2: CoreFoundation.CFRange): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorGetBitAtIndex(param1: CoreFoundation.CFBitVector, param2: Swift.Int): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorGetBits(param1: CoreFoundation.CFBitVector, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFBitVectorGetCount(param1: CoreFoundation.CFBitVector): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorGetCountOfBit(param1: CoreFoundation.CFBitVector, param2: CoreFoundation.CFRange, param3: Swift.UInt32): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorGetFirstIndexOfBit(param1: CoreFoundation.CFBitVector, param2: CoreFoundation.CFRange, param3: Swift.UInt32): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorGetLastIndexOfBit(param1: CoreFoundation.CFBitVector, param2: CoreFoundation.CFRange, param3: Swift.UInt32): Swift.Int;
export function CFBitVectorGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorSetAllBits(param1: CoreFoundation.CFMutableBitVector, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorSetBitAtIndex(param1: CoreFoundation.CFMutableBitVector, param2: Swift.Int, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorSetBits(param1: CoreFoundation.CFMutableBitVector, param2: CoreFoundation.CFRange, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBitVectorSetCount(param1: CoreFoundation.CFMutableBitVector, param2: Swift.Int): void;
export function CFBooleanGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFBooleanGetValue(param1: CoreFoundation.CFBoolean): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCopyAuxiliaryExecutableURL(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFString): CoreFoundation.CFURL;
/**
 * @paramLabel _
 */
export function CFBundleCopyBuiltInPlugInsURL(param1: CoreFoundation.CFBundle): CoreFoundation.CFURL;
/**
 * @paramLabel _
 */
export function CFBundleCopyBundleLocalizations(param1: CoreFoundation.CFBundle): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CFBundleCopyBundleURL(param1: CoreFoundation.CFBundle): CoreFoundation.CFURL;
/**
 * @paramLabel _
 */
export function CFBundleCopyExecutableArchitectures(param1: CoreFoundation.CFBundle): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CFBundleCopyExecutableArchitecturesForURL(param1: CoreFoundation.CFURL): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CFBundleCopyExecutableURL(param1: CoreFoundation.CFBundle): CoreFoundation.CFURL;
/**
 * @paramLabel _
 */
export function CFBundleCopyInfoDictionaryForURL(param1: CoreFoundation.CFURL): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 */
export function CFBundleCopyInfoDictionaryInDirectory(param1: CoreFoundation.CFURL): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCopyLocalizationsForPreferences(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFArray): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CFBundleCopyLocalizationsForURL(param1: CoreFoundation.CFURL): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCopyLocalizedString(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFBundleCopyPreferredLocalizationsFromArray(param1: CoreFoundation.CFArray): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CFBundleCopyPrivateFrameworksURL(param1: CoreFoundation.CFBundle): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCopyResourceURL(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCopyResourceURLForLocalization(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString, param5: CoreFoundation.CFString): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCopyResourceURLInDirectory(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCopyResourceURLsOfType(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCopyResourceURLsOfTypeForLocalization(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCopyResourceURLsOfTypeInDirectory(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CFBundleCopyResourcesDirectoryURL(param1: CoreFoundation.CFBundle): CoreFoundation.CFURL;
/**
 * @paramLabel _
 */
export function CFBundleCopySharedFrameworksURL(param1: CoreFoundation.CFBundle): CoreFoundation.CFURL;
/**
 * @paramLabel _
 */
export function CFBundleCopySharedSupportURL(param1: CoreFoundation.CFBundle): CoreFoundation.CFURL;
/**
 * @paramLabel _
 */
export function CFBundleCopySupportFilesDirectoryURL(param1: CoreFoundation.CFBundle): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL): CoreFoundation.CFBundle;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleCreateBundlesFromDirectory(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL, param3: CoreFoundation.CFString): CoreFoundation.CFArray;
export function CFBundleGetAllBundles(): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CFBundleGetBundleWithIdentifier(param1: CoreFoundation.CFString): CoreFoundation.CFBundle;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleGetDataPointerForName(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFString): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleGetDataPointersForNames(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFArray, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFBundleGetDevelopmentRegion(param1: CoreFoundation.CFBundle): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleGetFunctionPointerForName(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFString): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleGetFunctionPointersForNames(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFArray, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFBundleGetIdentifier(param1: CoreFoundation.CFBundle): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFBundleGetInfoDictionary(param1: CoreFoundation.CFBundle): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 */
export function CFBundleGetLocalInfoDictionary(param1: CoreFoundation.CFBundle): CoreFoundation.CFDictionary;
export function CFBundleGetMainBundle(): CoreFoundation.CFBundle;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleGetPackageInfo(param1: CoreFoundation.CFBundle, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleGetPackageInfoInDirectory(param1: CoreFoundation.CFURL, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFBundleGetPlugIn(param1: CoreFoundation.CFBundle): CoreFoundation.CFPlugIn;
export function CFBundleGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleGetValueForInfoDictionaryKey(param1: CoreFoundation.CFBundle, param2: CoreFoundation.CFString): CoreFoundation.CFTypeRef;
/**
 * @paramLabel _
 */
export function CFBundleGetVersionNumber(param1: CoreFoundation.CFBundle): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CFBundleIsExecutableLoaded(param1: CoreFoundation.CFBundle): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFBundleLoadExecutable(param1: CoreFoundation.CFBundle): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundleLoadExecutableAndReturnError(param1: CoreFoundation.CFBundle, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFBundlePreflightExecutable(param1: CoreFoundation.CFBundle, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFBundleUnloadExecutable(param1: CoreFoundation.CFBundle): void;
export var CFByteOrderBigEndian: CoreFoundation.__CFByteOrder
export function CFByteOrderGetCurrent(): Swift.Int;
export var CFByteOrderLittleEndian: CoreFoundation.__CFByteOrder
export var CFByteOrderUnknown: CoreFoundation.__CFByteOrder
export function CFCalendarCopyCurrent(): CoreFoundation.CFCalendar;
/**
 * @paramLabel _
 */
export function CFCalendarCopyLocale(param1: CoreFoundation.CFCalendar): CoreFoundation.CFLocale;
/**
 * @paramLabel _
 */
export function CFCalendarCopyTimeZone(param1: CoreFoundation.CFCalendar): CoreFoundation.CFTimeZone;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCalendarCreateWithIdentifier(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFCalendarIdentifier): CoreFoundation.CFCalendar;
/**
 * @paramLabel _
 */
export function CFCalendarGetFirstWeekday(param1: CoreFoundation.CFCalendar): Swift.Int;
/**
 * @paramLabel _
 */
export function CFCalendarGetIdentifier(param1: CoreFoundation.CFCalendar): CoreFoundation.CFCalendarIdentifier;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCalendarGetMaximumRangeOfUnit(param1: CoreFoundation.CFCalendar, param2: CoreFoundation.CFCalendarUnit): CoreFoundation.CFRange;
/**
 * @paramLabel _
 */
export function CFCalendarGetMinimumDaysInFirstWeek(param1: CoreFoundation.CFCalendar): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCalendarGetMinimumRangeOfUnit(param1: CoreFoundation.CFCalendar, param2: CoreFoundation.CFCalendarUnit): CoreFoundation.CFRange;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFCalendarGetOrdinalityOfUnit(param1: CoreFoundation.CFCalendar, param2: CoreFoundation.CFCalendarUnit, param3: CoreFoundation.CFCalendarUnit, param4: Swift.Double): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFCalendarGetRangeOfUnit(param1: CoreFoundation.CFCalendar, param2: CoreFoundation.CFCalendarUnit, param3: CoreFoundation.CFCalendarUnit, param4: Swift.Double): CoreFoundation.CFRange;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFCalendarGetTimeRangeOfUnit(param1: CoreFoundation.CFCalendar, param2: CoreFoundation.CFCalendarUnit, param3: Swift.Double, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
export function CFCalendarGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCalendarSetFirstWeekday(param1: CoreFoundation.CFCalendar, param2: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCalendarSetLocale(param1: CoreFoundation.CFCalendar, param2: CoreFoundation.CFLocale): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCalendarSetMinimumDaysInFirstWeek(param1: CoreFoundation.CFCalendar, param2: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCalendarSetTimeZone(param1: CoreFoundation.CFCalendar, param2: CoreFoundation.CFTimeZone): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetAddCharactersInRange(param1: CoreFoundation.CFMutableCharacterSet, param2: CoreFoundation.CFRange): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetAddCharactersInString(param1: CoreFoundation.CFMutableCharacterSet, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetCreateBitmapRepresentation(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFCharacterSet): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFCharacterSet): CoreFoundation.CFCharacterSet;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetCreateInvertedSet(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFCharacterSet): CoreFoundation.CFCharacterSet;
/**
 * @paramLabel _
 */
export function CFCharacterSetCreateMutable(param1: CoreFoundation.CFAllocator): CoreFoundation.CFMutableCharacterSet;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetCreateMutableCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFCharacterSet): CoreFoundation.CFMutableCharacterSet;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetCreateWithBitmapRepresentation(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFData): CoreFoundation.CFCharacterSet;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetCreateWithCharactersInRange(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFRange): CoreFoundation.CFCharacterSet;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetCreateWithCharactersInString(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString): CoreFoundation.CFCharacterSet;
/**
 * @paramLabel _
 */
export function CFCharacterSetGetPredefined(param1: CoreFoundation.CFCharacterSetPredefinedSet): CoreFoundation.CFCharacterSet;
export function CFCharacterSetGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetHasMemberInPlane(param1: CoreFoundation.CFCharacterSet, param2: Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetIntersect(param1: CoreFoundation.CFMutableCharacterSet, param2: CoreFoundation.CFCharacterSet): void;
/**
 * @paramLabel _
 */
export function CFCharacterSetInvert(param1: CoreFoundation.CFMutableCharacterSet): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetIsCharacterMember(param1: CoreFoundation.CFCharacterSet, param2: Swift.UInt16): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetIsLongCharacterMember(param1: CoreFoundation.CFCharacterSet, param2: Swift.UInt32): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetIsSupersetOfSet(param1: CoreFoundation.CFCharacterSet, param2: CoreFoundation.CFCharacterSet): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetRemoveCharactersInRange(param1: CoreFoundation.CFMutableCharacterSet, param2: CoreFoundation.CFRange): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetRemoveCharactersInString(param1: CoreFoundation.CFMutableCharacterSet, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFCharacterSetUnion(param1: CoreFoundation.CFMutableCharacterSet, param2: CoreFoundation.CFCharacterSet): void;
/**
 * @paramLabel _
 */
export function CFConvertDoubleHostToSwapped(param1: Swift.Double): CoreFoundation.CFSwappedFloat64;
/**
 * @paramLabel _
 */
export function CFConvertDoubleSwappedToHost(param1: CoreFoundation.CFSwappedFloat64): Swift.Double;
/**
 * @paramLabel _
 */
export function CFConvertFloat32HostToSwapped(param1: Swift.Float): CoreFoundation.CFSwappedFloat32;
/**
 * @paramLabel _
 */
export function CFConvertFloat32SwappedToHost(param1: CoreFoundation.CFSwappedFloat32): Swift.Float;
/**
 * @paramLabel _
 */
export function CFConvertFloat64HostToSwapped(param1: Swift.Double): CoreFoundation.CFSwappedFloat64;
/**
 * @paramLabel _
 */
export function CFConvertFloat64SwappedToHost(param1: CoreFoundation.CFSwappedFloat64): Swift.Double;
/**
 * @paramLabel _
 */
export function CFConvertFloatHostToSwapped(param1: Swift.Float): CoreFoundation.CFSwappedFloat32;
/**
 * @paramLabel _
 */
export function CFConvertFloatSwappedToHost(param1: CoreFoundation.CFSwappedFloat32): Swift.Float;
/**
 * @paramLabel _
 */
export function CFCopyDescription(param1: CoreFoundation.CFTypeRef): CoreFoundation.CFString;
export function CFCopyHomeDirectoryURL(): CoreFoundation.CFURL;
/**
 * @paramLabel _
 */
export function CFCopyTypeIDDescription(param1: Swift.UInt): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataAppendBytes(param1: CoreFoundation.CFMutableData, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFData): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataCreateMutable(param1: CoreFoundation.CFAllocator, param2: Swift.Int): CoreFoundation.CFMutableData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataCreateMutableCopy(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFData): CoreFoundation.CFMutableData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataCreateWithBytesNoCopy(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int, param4: CoreFoundation.CFAllocator): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataDeleteBytes(param1: CoreFoundation.CFMutableData, param2: CoreFoundation.CFRange): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataFind(param1: CoreFoundation.CFData, param2: CoreFoundation.CFData, param3: CoreFoundation.CFRange, param4: CoreFoundation.CFDataSearchFlags): CoreFoundation.CFRange;
/**
 * @paramLabel _
 */
export function CFDataGetBytePtr(param1: CoreFoundation.CFData): Swift.UnsafePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataGetBytes(param1: CoreFoundation.CFData, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFDataGetLength(param1: CoreFoundation.CFData): Swift.Int;
/**
 * @paramLabel _
 */
export function CFDataGetMutableBytePtr(param1: CoreFoundation.CFMutableData): Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>;
export function CFDataGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataIncreaseLength(param1: CoreFoundation.CFMutableData, param2: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataReplaceBytes(param1: CoreFoundation.CFMutableData, param2: CoreFoundation.CFRange, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDataSetLength(param1: CoreFoundation.CFMutableData, param2: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateCompare(param1: CoreFoundation.CFDate, param2: CoreFoundation.CFDate, param3: Swift.UnsafeMutableRawPointer): CoreFoundation.CFComparisonResult;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateCreate(param1: CoreFoundation.CFAllocator, param2: Swift.Double): CoreFoundation.CFDate;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateFormatterCopyProperty(param1: CoreFoundation.CFDateFormatter, param2: CoreFoundation.CFDateFormatterKey): CoreFoundation.CFTypeRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateFormatterCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFLocale, param3: CoreFoundation.CFDateFormatterStyle, param4: CoreFoundation.CFDateFormatterStyle): CoreFoundation.CFDateFormatter;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateFormatterCreateDateFormatFromTemplate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: Swift.UInt, param4: CoreFoundation.CFLocale): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateFormatterCreateDateFromString(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFDateFormatter, param3: CoreFoundation.CFString, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFDate;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateFormatterCreateISO8601Formatter(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFISO8601DateFormatOptions): CoreFoundation.CFDateFormatter;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateFormatterCreateStringWithAbsoluteTime(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFDateFormatter, param3: Swift.Double): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateFormatterCreateStringWithDate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFDateFormatter, param3: CoreFoundation.CFDate): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateFormatterGetAbsoluteTimeFromString(param1: CoreFoundation.CFDateFormatter, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFDateFormatterGetDateStyle(param1: CoreFoundation.CFDateFormatter): CoreFoundation.CFDateFormatterStyle;
/**
 * @paramLabel _
 */
export function CFDateFormatterGetFormat(param1: CoreFoundation.CFDateFormatter): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFDateFormatterGetLocale(param1: CoreFoundation.CFDateFormatter): CoreFoundation.CFLocale;
/**
 * @paramLabel _
 */
export function CFDateFormatterGetTimeStyle(param1: CoreFoundation.CFDateFormatter): CoreFoundation.CFDateFormatterStyle;
export function CFDateFormatterGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateFormatterSetFormat(param1: CoreFoundation.CFDateFormatter, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateFormatterSetProperty(param1: CoreFoundation.CFDateFormatter, param2: CoreFoundation.CFString, param3: CoreFoundation.CFTypeRef): void;
/**
 * @paramLabel _
 */
export function CFDateGetAbsoluteTime(param1: CoreFoundation.CFDate): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDateGetTimeIntervalSinceDate(param1: CoreFoundation.CFDate, param2: CoreFoundation.CFDate): Swift.Double;
export function CFDateGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryAddValue(param1: CoreFoundation.CFMutableDictionary, param2: Swift.UnsafeRawPointer, param3: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryApplyFunction(param1: CoreFoundation.CFDictionary, param2: , param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryContainsKey(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeRawPointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryContainsValue(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeRawPointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.Int, param5: Swift.UnsafePointer<Swift.UnsafePointer>, param6: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFDictionary): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryCreateMutable(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFMutableDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryCreateMutableCopy(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFDictionary): CoreFoundation.CFMutableDictionary;
/**
 * @paramLabel _
 */
export function CFDictionaryGetCount(param1: CoreFoundation.CFDictionary): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryGetCountOfKey(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeRawPointer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryGetCountOfValue(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeRawPointer): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryGetKeysAndValues(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
export function CFDictionaryGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryGetValue(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeRawPointer): Swift.UnsafeRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryGetValueIfPresent(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeRawPointer, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFDictionaryRemoveAllValues(param1: CoreFoundation.CFMutableDictionary): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryRemoveValue(param1: CoreFoundation.CFMutableDictionary, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionaryReplaceValue(param1: CoreFoundation.CFMutableDictionary, param2: Swift.UnsafeRawPointer, param3: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFDictionarySetValue(param1: CoreFoundation.CFMutableDictionary, param2: Swift.UnsafeRawPointer, param3: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFEqual(param1: CoreFoundation.CFTypeRef, param2: CoreFoundation.CFTypeRef): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFErrorCopyDescription(param1: CoreFoundation.CFError): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFErrorCopyFailureReason(param1: CoreFoundation.CFError): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFErrorCopyRecoverySuggestion(param1: CoreFoundation.CFError): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFErrorCopyUserInfo(param1: CoreFoundation.CFError): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFErrorCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFErrorDomain, param3: Swift.Int, param4: CoreFoundation.CFDictionary): CoreFoundation.CFError;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFErrorCreateWithUserInfoKeysAndValues(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFErrorDomain, param3: Swift.Int, param4: Swift.UnsafePointer<Swift.UnsafePointer>, param5: Swift.UnsafePointer<Swift.UnsafePointer>, param6: Swift.Int): CoreFoundation.CFError;
/**
 * @paramLabel _
 */
export function CFErrorGetCode(param1: CoreFoundation.CFError): Swift.Int;
/**
 * @paramLabel _
 */
export function CFErrorGetDomain(param1: CoreFoundation.CFError): CoreFoundation.CFErrorDomain;
export function CFErrorGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileDescriptorCreate(param1: CoreFoundation.CFAllocator, param2: Swift.Int32, param3: Swift.Bool, param4: CoreFoundation.CFFileDescriptorCallBack, param5: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFFileDescriptor;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileDescriptorCreateRunLoopSource(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFFileDescriptor, param3: Swift.Int): CoreFoundation.CFRunLoopSource;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileDescriptorDisableCallBacks(param1: CoreFoundation.CFFileDescriptor, param2: Swift.UInt): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileDescriptorEnableCallBacks(param1: CoreFoundation.CFFileDescriptor, param2: Swift.UInt): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileDescriptorGetContext(param1: CoreFoundation.CFFileDescriptor, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFFileDescriptorGetNativeDescriptor(param1: CoreFoundation.CFFileDescriptor): Swift.Int32;
export function CFFileDescriptorGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFFileDescriptorInvalidate(param1: CoreFoundation.CFFileDescriptor): void;
/**
 * @paramLabel _
 */
export function CFFileDescriptorIsValid(param1: CoreFoundation.CFFileDescriptor): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecurityClearProperties(param1: CoreFoundation.CFFileSecurity, param2: CoreFoundation.CFFileSecurityClearOptions): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecurityCopyAccessControlList(param1: CoreFoundation.CFFileSecurity, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecurityCopyGroupUUID(param1: CoreFoundation.CFFileSecurity, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecurityCopyOwnerUUID(param1: CoreFoundation.CFFileSecurity, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFFileSecurityCreate(param1: CoreFoundation.CFAllocator): CoreFoundation.CFFileSecurity;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecurityCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFFileSecurity): CoreFoundation.CFFileSecurity;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecurityGetGroup(param1: CoreFoundation.CFFileSecurity, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecurityGetMode(param1: CoreFoundation.CFFileSecurity, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecurityGetOwner(param1: CoreFoundation.CFFileSecurity, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
export function CFFileSecurityGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecuritySetAccessControlList(param1: CoreFoundation.CFFileSecurity, param2: Darwin.acl_t): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecuritySetGroup(param1: CoreFoundation.CFFileSecurity, param2: Swift.UInt32): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecuritySetGroupUUID(param1: CoreFoundation.CFFileSecurity, param2: CoreFoundation.CFUUID): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecuritySetMode(param1: CoreFoundation.CFFileSecurity, param2: Swift.UInt16): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecuritySetOwner(param1: CoreFoundation.CFFileSecurity, param2: Swift.UInt32): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFFileSecuritySetOwnerUUID(param1: CoreFoundation.CFFileSecurity, param2: CoreFoundation.CFUUID): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFGetAllocator(param1: CoreFoundation.CFTypeRef): CoreFoundation.CFAllocator;
/**
 * @paramLabel _
 */
export function CFGetRetainCount(param1: CoreFoundation.CFTypeRef): Swift.Int;
/**
 * @paramLabel _
 */
export function CFGetTypeID(param1: CoreFoundation.CFTypeRef): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFGregorianDateGetAbsoluteTime(param1: CoreFoundation.CFGregorianDate, param2: CoreFoundation.CFTimeZone): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFGregorianDateIsValid(param1: CoreFoundation.CFGregorianDate, param2: Swift.UInt): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFHash(param1: CoreFoundation.CFTypeRef): Swift.UInt;
export function CFLocaleCopyAvailableLocaleIdentifiers(): CoreFoundation.CFArray;
export function CFLocaleCopyCommonISOCurrencyCodes(): CoreFoundation.CFArray;
export function CFLocaleCopyCurrent(): CoreFoundation.CFLocale;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFLocaleCopyDisplayNameForPropertyValue(param1: CoreFoundation.CFLocale, param2: CoreFoundation.CFLocaleKey, param3: CoreFoundation.CFString): CoreFoundation.CFString;
export function CFLocaleCopyISOCountryCodes(): CoreFoundation.CFArray;
export function CFLocaleCopyISOCurrencyCodes(): CoreFoundation.CFArray;
export function CFLocaleCopyISOLanguageCodes(): CoreFoundation.CFArray;
export function CFLocaleCopyPreferredLanguages(): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFLocaleCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFLocaleIdentifier): CoreFoundation.CFLocale;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFLocaleCreateCanonicalLanguageIdentifierFromString(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString): CoreFoundation.CFLocaleIdentifier;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFLocaleCreateCanonicalLocaleIdentifierFromScriptManagerCodes(param1: CoreFoundation.CFAllocator, param2: Swift.Int16, param3: Swift.Int16): CoreFoundation.CFLocaleIdentifier;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFLocaleCreateCanonicalLocaleIdentifierFromString(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString): CoreFoundation.CFLocaleIdentifier;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFLocaleCreateComponentsFromLocaleIdentifier(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFLocaleIdentifier): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFLocaleCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFLocale): CoreFoundation.CFLocale;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFLocaleCreateLocaleIdentifierFromComponents(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFDictionary): CoreFoundation.CFLocaleIdentifier;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFLocaleCreateLocaleIdentifierFromWindowsLocaleCode(param1: CoreFoundation.CFAllocator, param2: Swift.UInt32): CoreFoundation.CFLocaleIdentifier;
/**
 * @paramLabel _
 */
export function CFLocaleGetIdentifier(param1: CoreFoundation.CFLocale): CoreFoundation.CFLocaleIdentifier;
/**
 * @paramLabel _
 */
export function CFLocaleGetLanguageCharacterDirection(param1: CoreFoundation.CFString): CoreFoundation.CFLocaleLanguageDirection;
/**
 * @paramLabel _
 */
export function CFLocaleGetLanguageLineDirection(param1: CoreFoundation.CFString): CoreFoundation.CFLocaleLanguageDirection;
export function CFLocaleGetSystem(): CoreFoundation.CFLocale;
export function CFLocaleGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFLocaleGetValue(param1: CoreFoundation.CFLocale, param2: CoreFoundation.CFLocaleKey): CoreFoundation.CFTypeRef;
/**
 * @paramLabel _
 */
export function CFLocaleGetWindowsLocaleCodeFromLocaleIdentifier(param1: CoreFoundation.CFLocaleIdentifier): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFMachPortCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFMachPortCallBack, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFMachPort;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFMachPortCreateRunLoopSource(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFMachPort, param3: Swift.Int): CoreFoundation.CFRunLoopSource;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFMachPortCreateWithPort(param1: CoreFoundation.CFAllocator, param2: Swift.UInt32, param3: CoreFoundation.CFMachPortCallBack, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFMachPort;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFMachPortGetContext(param1: CoreFoundation.CFMachPort, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFMachPortGetInvalidationCallBack(param1: CoreFoundation.CFMachPort): CoreFoundation.CFMachPortInvalidationCallBack;
/**
 * @paramLabel _
 */
export function CFMachPortGetPort(param1: CoreFoundation.CFMachPort): Swift.UInt32;
export function CFMachPortGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFMachPortInvalidate(param1: CoreFoundation.CFMachPort): void;
/**
 * @paramLabel _
 */
export function CFMachPortIsValid(param1: CoreFoundation.CFMachPort): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFMachPortSetInvalidationCallBack(param1: CoreFoundation.CFMachPort, param2: CoreFoundation.CFMachPortInvalidationCallBack): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFMessagePortCreateLocal(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFMessagePortCallBack, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFMessagePort;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFMessagePortCreateRemote(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString): CoreFoundation.CFMessagePort;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFMessagePortCreateRunLoopSource(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFMessagePort, param3: Swift.Int): CoreFoundation.CFRunLoopSource;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFMessagePortGetContext(param1: CoreFoundation.CFMessagePort, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFMessagePortGetInvalidationCallBack(param1: CoreFoundation.CFMessagePort): CoreFoundation.CFMessagePortInvalidationCallBack;
/**
 * @paramLabel _
 */
export function CFMessagePortGetName(param1: CoreFoundation.CFMessagePort): CoreFoundation.CFString;
export function CFMessagePortGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFMessagePortInvalidate(param1: CoreFoundation.CFMessagePort): void;
/**
 * @paramLabel _
 */
export function CFMessagePortIsRemote(param1: CoreFoundation.CFMessagePort): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFMessagePortIsValid(param1: CoreFoundation.CFMessagePort): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFMessagePortSendRequest(param1: CoreFoundation.CFMessagePort, param2: Swift.Int32, param3: CoreFoundation.CFData, param4: Swift.Double, param5: Swift.Double, param6: CoreFoundation.CFString, param7: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFMessagePortSetDispatchQueue(param1: CoreFoundation.CFMessagePort, param2: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFMessagePortSetInvalidationCallBack(param1: CoreFoundation.CFMessagePort, param2: CoreFoundation.CFMessagePortInvalidationCallBack): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFMessagePortSetName(param1: CoreFoundation.CFMessagePort, param2: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNotificationCenterAddObserver(param1: CoreFoundation.CFNotificationCenter, param2: Swift.UnsafeRawPointer, param3: CoreFoundation.CFNotificationCallback, param4: CoreFoundation.CFString, param5: Swift.UnsafeRawPointer, param6: CoreFoundation.CFNotificationSuspensionBehavior): void;
export function CFNotificationCenterGetDarwinNotifyCenter(): CoreFoundation.CFNotificationCenter;
export function CFNotificationCenterGetLocalCenter(): CoreFoundation.CFNotificationCenter;
export function CFNotificationCenterGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNotificationCenterPostNotification(param1: CoreFoundation.CFNotificationCenter, param2: CoreFoundation.CFNotificationName, param3: Swift.UnsafeRawPointer, param4: CoreFoundation.CFDictionary, param5: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNotificationCenterPostNotificationWithOptions(param1: CoreFoundation.CFNotificationCenter, param2: CoreFoundation.CFNotificationName, param3: Swift.UnsafeRawPointer, param4: CoreFoundation.CFDictionary, param5: Swift.UInt): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNotificationCenterRemoveEveryObserver(param1: CoreFoundation.CFNotificationCenter, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNotificationCenterRemoveObserver(param1: CoreFoundation.CFNotificationCenter, param2: Swift.UnsafeRawPointer, param3: CoreFoundation.CFNotificationName, param4: Swift.UnsafeRawPointer): void;
export function CFNullGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberCompare(param1: CoreFoundation.CFNumber, param2: CoreFoundation.CFNumber, param3: Swift.UnsafeMutableRawPointer): CoreFoundation.CFComparisonResult;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFNumberType, param3: Swift.UnsafeRawPointer): CoreFoundation.CFNumber;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberFormatterCopyProperty(param1: CoreFoundation.CFNumberFormatter, param2: CoreFoundation.CFNumberFormatterKey): CoreFoundation.CFTypeRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberFormatterCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFLocale, param3: CoreFoundation.CFNumberFormatterStyle): CoreFoundation.CFNumberFormatter;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberFormatterCreateNumberFromString(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFNumberFormatter, param3: CoreFoundation.CFString, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UInt): CoreFoundation.CFNumber;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberFormatterCreateStringWithNumber(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFNumberFormatter, param3: CoreFoundation.CFNumber): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberFormatterCreateStringWithValue(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFNumberFormatter, param3: CoreFoundation.CFNumberType, param4: Swift.UnsafeRawPointer): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberFormatterGetDecimalInfoForCurrencyCode(param1: CoreFoundation.CFString, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFNumberFormatterGetFormat(param1: CoreFoundation.CFNumberFormatter): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFNumberFormatterGetLocale(param1: CoreFoundation.CFNumberFormatter): CoreFoundation.CFLocale;
/**
 * @paramLabel _
 */
export function CFNumberFormatterGetStyle(param1: CoreFoundation.CFNumberFormatter): CoreFoundation.CFNumberFormatterStyle;
export function CFNumberFormatterGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberFormatterGetValueFromString(param1: CoreFoundation.CFNumberFormatter, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: CoreFoundation.CFNumberType, param5: Swift.UnsafeMutableRawPointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberFormatterSetFormat(param1: CoreFoundation.CFNumberFormatter, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberFormatterSetProperty(param1: CoreFoundation.CFNumberFormatter, param2: CoreFoundation.CFNumberFormatterKey, param3: CoreFoundation.CFTypeRef): void;
/**
 * @paramLabel _
 */
export function CFNumberGetByteSize(param1: CoreFoundation.CFNumber): Swift.Int;
/**
 * @paramLabel _
 */
export function CFNumberGetType(param1: CoreFoundation.CFNumber): CoreFoundation.CFNumberType;
export function CFNumberGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFNumberGetValue(param1: CoreFoundation.CFNumber, param2: CoreFoundation.CFNumberType, param3: Swift.UnsafeMutableRawPointer): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFNumberIsFloatType(param1: CoreFoundation.CFNumber): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFPlugInAddInstanceForFactory(param1: CoreFoundation.CFUUID): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPlugInCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL): CoreFoundation.CFPlugIn;
/**
 * @paramLabel _
 */
export function CFPlugInFindFactoriesForPlugInType(param1: CoreFoundation.CFUUID): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPlugInFindFactoriesForPlugInTypeInPlugIn(param1: CoreFoundation.CFUUID, param2: CoreFoundation.CFPlugIn): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CFPlugInGetBundle(param1: CoreFoundation.CFPlugIn): CoreFoundation.CFBundle;
export function CFPlugInGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPlugInInstanceCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFUUID, param3: CoreFoundation.CFUUID): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPlugInInstanceCreateWithInstanceDataSize(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFPlugInInstanceDeallocateInstanceDataFunction, param4: CoreFoundation.CFString, param5: CoreFoundation.CFPlugInInstanceGetInterfaceFunction): CoreFoundation.CFPlugInInstance;
/**
 * @paramLabel _
 */
export function CFPlugInInstanceGetFactoryName(param1: CoreFoundation.CFPlugInInstance): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFPlugInInstanceGetInstanceData(param1: CoreFoundation.CFPlugInInstance): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPlugInInstanceGetInterfaceFunctionTable(param1: CoreFoundation.CFPlugInInstance, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
export function CFPlugInInstanceGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFPlugInIsLoadOnDemand(param1: CoreFoundation.CFPlugIn): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPlugInRegisterFactoryFunction(param1: CoreFoundation.CFUUID, param2: CoreFoundation.CFPlugInFactoryFunction): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPlugInRegisterFactoryFunctionByName(param1: CoreFoundation.CFUUID, param2: CoreFoundation.CFPlugIn, param3: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPlugInRegisterPlugInType(param1: CoreFoundation.CFUUID, param2: CoreFoundation.CFUUID): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFPlugInRemoveInstanceForFactory(param1: CoreFoundation.CFUUID): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPlugInSetLoadOnDemand(param1: CoreFoundation.CFPlugIn, param2: Swift.Bool): void;
/**
 * @paramLabel _
 */
export function CFPlugInUnregisterFactory(param1: CoreFoundation.CFUUID): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPlugInUnregisterPlugInType(param1: CoreFoundation.CFUUID, param2: CoreFoundation.CFUUID): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesAddSuitePreferencesToApp(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 */
export function CFPreferencesAppSynchronize(param1: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesAppValueIsForced(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesCopyAppValue(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString): AnyObject;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesCopyKeyList(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesCopyMultiple(param1: CoreFoundation.CFArray, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesCopyValue(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString): AnyObject;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesGetAppBooleanValue(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesGetAppIntegerValue(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutablePointer<Darwin.DarwinBoolean>): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesRemoveSuitePreferencesFromApp(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesSetAppValue(param1: CoreFoundation.CFString, param2: AnyObject, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesSetMultiple(param1: CoreFoundation.CFDictionary, param2: CoreFoundation.CFArray, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString, param5: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesSetValue(param1: CoreFoundation.CFString, param2: AnyObject, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString, param5: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPreferencesSynchronize(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPropertyListCreateData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFPropertyList, param3: CoreFoundation.CFPropertyListFormat, param4: Swift.UInt, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPropertyListCreateDeepCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFPropertyList, param3: Swift.UInt): CoreFoundation.CFPropertyList;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPropertyListCreateFromStream(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFReadStream, param3: Swift.Int, param4: Swift.UInt, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPropertyListCreateFromXMLData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFData, param3: Swift.UInt, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPropertyListCreateWithData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFData, param3: Swift.UInt, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPropertyListCreateWithStream(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFReadStream, param3: Swift.Int, param4: Swift.UInt, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPropertyListCreateXMLData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFPropertyList): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFPropertyListIsValid(param1: CoreFoundation.CFPropertyList, param2: CoreFoundation.CFPropertyListFormat): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPropertyListWrite(param1: CoreFoundation.CFPropertyList, param2: CoreFoundation.CFWriteStream, param3: CoreFoundation.CFPropertyListFormat, param4: Swift.UInt, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFPropertyListWriteToStream(param1: CoreFoundation.CFPropertyList, param2: CoreFoundation.CFWriteStream, param3: CoreFoundation.CFPropertyListFormat, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFRangeMake(param1: Swift.Int, param2: Swift.Int): CoreFoundation.CFRange;
/**
 * @paramLabel _
 */
export function CFReadStreamClose(param1: CoreFoundation.CFReadStream): void;
/**
 * @paramLabel _
 */
export function CFReadStreamCopyDispatchQueue(param1: CoreFoundation.CFReadStream): Dispatch.DispatchQueue;
/**
 * @paramLabel _
 */
export function CFReadStreamCopyError(param1: CoreFoundation.CFReadStream): CoreFoundation.CFError;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamCopyProperty(param1: CoreFoundation.CFReadStream, param2: CoreFoundation.CFStreamPropertyKey): CoreFoundation.CFTypeRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamCreateWithBytesNoCopy(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int, param4: CoreFoundation.CFAllocator): CoreFoundation.CFReadStream;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamCreateWithFile(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL): CoreFoundation.CFReadStream;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamGetBuffer(param1: CoreFoundation.CFReadStream, param2: Swift.Int, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.UnsafePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 */
export function CFReadStreamGetError(param1: CoreFoundation.CFReadStream): CoreFoundation.CFStreamError;
/**
 * @paramLabel _
 */
export function CFReadStreamGetStatus(param1: CoreFoundation.CFReadStream): CoreFoundation.CFStreamStatus;
export function CFReadStreamGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFReadStreamHasBytesAvailable(param1: CoreFoundation.CFReadStream): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFReadStreamOpen(param1: CoreFoundation.CFReadStream): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamRead(param1: CoreFoundation.CFReadStream, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamScheduleWithRunLoop(param1: CoreFoundation.CFReadStream, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFRunLoopMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamSetClient(param1: CoreFoundation.CFReadStream, param2: Swift.UInt, param3: CoreFoundation.CFReadStreamClientCallBack, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamSetDispatchQueue(param1: CoreFoundation.CFReadStream, param2: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamSetProperty(param1: CoreFoundation.CFReadStream, param2: CoreFoundation.CFStreamPropertyKey, param3: CoreFoundation.CFTypeRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFReadStreamUnscheduleFromRunLoop(param1: CoreFoundation.CFReadStream, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFRunLoopMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopAddCommonMode(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopAddObserver(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopObserver, param3: CoreFoundation.CFRunLoopMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopAddSource(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopSource, param3: CoreFoundation.CFRunLoopMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopAddTimer(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopTimer, param3: CoreFoundation.CFRunLoopMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopContainsObserver(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopObserver, param3: CoreFoundation.CFRunLoopMode): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopContainsSource(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopSource, param3: CoreFoundation.CFRunLoopMode): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopContainsTimer(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopTimer, param3: CoreFoundation.CFRunLoopMode): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFRunLoopCopyAllModes(param1: CoreFoundation.CFRunLoop): CoreFoundation.CFArray;
/**
 * @paramLabel _
 */
export function CFRunLoopCopyCurrentMode(param1: CoreFoundation.CFRunLoop): CoreFoundation.CFRunLoopMode;
export function CFRunLoopGetCurrent(): CoreFoundation.CFRunLoop;
export function CFRunLoopGetMain(): CoreFoundation.CFRunLoop;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopGetNextTimerFireDate(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopMode): Swift.Double;
export function CFRunLoopGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFRunLoopIsWaiting(param1: CoreFoundation.CFRunLoop): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopObserverCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UInt, param3: Swift.Bool, param4: Swift.Int, param5: CoreFoundation.CFRunLoopObserverCallBack, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFRunLoopObserver;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopObserverCreateWithHandler(param1: CoreFoundation.CFAllocator, param2: Swift.UInt, param3: Swift.Bool, param4: Swift.Int, param5: ): CoreFoundation.CFRunLoopObserver;
/**
 * @paramLabel _
 */
export function CFRunLoopObserverDoesRepeat(param1: CoreFoundation.CFRunLoopObserver): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFRunLoopObserverGetActivities(param1: CoreFoundation.CFRunLoopObserver): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopObserverGetContext(param1: CoreFoundation.CFRunLoopObserver, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFRunLoopObserverGetOrder(param1: CoreFoundation.CFRunLoopObserver): Swift.Int;
export function CFRunLoopObserverGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFRunLoopObserverInvalidate(param1: CoreFoundation.CFRunLoopObserver): void;
/**
 * @paramLabel _
 */
export function CFRunLoopObserverIsValid(param1: CoreFoundation.CFRunLoopObserver): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopPerformBlock(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFTypeRef, param3: ): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopRemoveObserver(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopObserver, param3: CoreFoundation.CFRunLoopMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopRemoveSource(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopSource, param3: CoreFoundation.CFRunLoopMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopRemoveTimer(param1: CoreFoundation.CFRunLoop, param2: CoreFoundation.CFRunLoopTimer, param3: CoreFoundation.CFRunLoopMode): void;
export function CFRunLoopRun(): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopRunInMode(param1: CoreFoundation.CFRunLoopMode, param2: Swift.Double, param3: Swift.Bool): CoreFoundation.CFRunLoopRunResult;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopSourceCreate(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFRunLoopSource;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopSourceGetContext(param1: CoreFoundation.CFRunLoopSource, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFRunLoopSourceGetOrder(param1: CoreFoundation.CFRunLoopSource): Swift.Int;
export function CFRunLoopSourceGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFRunLoopSourceInvalidate(param1: CoreFoundation.CFRunLoopSource): void;
/**
 * @paramLabel _
 */
export function CFRunLoopSourceIsValid(param1: CoreFoundation.CFRunLoopSource): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFRunLoopSourceSignal(param1: CoreFoundation.CFRunLoopSource): void;
/**
 * @paramLabel _
 */
export function CFRunLoopStop(param1: CoreFoundation.CFRunLoop): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopTimerCreate(param1: CoreFoundation.CFAllocator, param2: Swift.Double, param3: Swift.Double, param4: Swift.UInt, param5: Swift.Int, param6: CoreFoundation.CFRunLoopTimerCallBack, param7: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFRunLoopTimer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopTimerCreateWithHandler(param1: CoreFoundation.CFAllocator, param2: Swift.Double, param3: Swift.Double, param4: Swift.UInt, param5: Swift.Int, param6: ): CoreFoundation.CFRunLoopTimer;
/**
 * @paramLabel _
 */
export function CFRunLoopTimerDoesRepeat(param1: CoreFoundation.CFRunLoopTimer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopTimerGetContext(param1: CoreFoundation.CFRunLoopTimer, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFRunLoopTimerGetInterval(param1: CoreFoundation.CFRunLoopTimer): Swift.Double;
/**
 * @paramLabel _
 */
export function CFRunLoopTimerGetNextFireDate(param1: CoreFoundation.CFRunLoopTimer): Swift.Double;
/**
 * @paramLabel _
 */
export function CFRunLoopTimerGetOrder(param1: CoreFoundation.CFRunLoopTimer): Swift.Int;
/**
 * @paramLabel _
 */
export function CFRunLoopTimerGetTolerance(param1: CoreFoundation.CFRunLoopTimer): Swift.Double;
export function CFRunLoopTimerGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFRunLoopTimerInvalidate(param1: CoreFoundation.CFRunLoopTimer): void;
/**
 * @paramLabel _
 */
export function CFRunLoopTimerIsValid(param1: CoreFoundation.CFRunLoopTimer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopTimerSetNextFireDate(param1: CoreFoundation.CFRunLoopTimer, param2: Swift.Double): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFRunLoopTimerSetTolerance(param1: CoreFoundation.CFRunLoopTimer, param2: Swift.Double): void;
/**
 * @paramLabel _
 */
export function CFRunLoopWakeUp(param1: CoreFoundation.CFRunLoop): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetAddValue(param1: CoreFoundation.CFMutableSet, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetApplyFunction(param1: CoreFoundation.CFSet, param2: , param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetContainsValue(param1: CoreFoundation.CFSet, param2: Swift.UnsafeRawPointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int, param4: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFSet;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFSet): CoreFoundation.CFSet;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetCreateMutable(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFMutableSet;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetCreateMutableCopy(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFSet): CoreFoundation.CFMutableSet;
/**
 * @paramLabel _
 */
export function CFSetGetCount(param1: CoreFoundation.CFSet): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetGetCountOfValue(param1: CoreFoundation.CFSet, param2: Swift.UnsafeRawPointer): Swift.Int;
export function CFSetGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetGetValue(param1: CoreFoundation.CFSet, param2: Swift.UnsafeRawPointer): Swift.UnsafeRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetGetValueIfPresent(param1: CoreFoundation.CFSet, param2: Swift.UnsafeRawPointer, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetGetValues(param1: CoreFoundation.CFSet, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFSetRemoveAllValues(param1: CoreFoundation.CFMutableSet): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetRemoveValue(param1: CoreFoundation.CFMutableSet, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetReplaceValue(param1: CoreFoundation.CFMutableSet, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSetSetValue(param1: CoreFoundation.CFMutableSet, param2: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 */
export function CFShow(param1: CoreFoundation.CFTypeRef): void;
/**
 * @paramLabel _
 */
export function CFShowStr(param1: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketConnectToAddress(param1: CoreFoundation.CFSocket, param2: CoreFoundation.CFData, param3: Swift.Double): CoreFoundation.CFSocketError;
/**
 * @paramLabel _
 */
export function CFSocketCopyAddress(param1: CoreFoundation.CFSocket): CoreFoundation.CFData;
/**
 * @paramLabel _
 */
export function CFSocketCopyPeerAddress(param1: CoreFoundation.CFSocket): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketCopyRegisteredSocketSignature(param1: Swift.UnsafePointer<Swift.UnsafePointer>, param2: Swift.Double, param3: CoreFoundation.CFString, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFSocketError;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketCopyRegisteredValue(param1: Swift.UnsafePointer<Swift.UnsafePointer>, param2: Swift.Double, param3: CoreFoundation.CFString, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFSocketError;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketCreate(param1: CoreFoundation.CFAllocator, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.UInt, param6: CoreFoundation.CFSocketCallBack, param7: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFSocket;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketCreateConnectedToSocketSignature(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.UInt, param4: CoreFoundation.CFSocketCallBack, param5: Swift.UnsafePointer<Swift.UnsafePointer>, param6: Swift.Double): CoreFoundation.CFSocket;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketCreateRunLoopSource(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFSocket, param3: Swift.Int): CoreFoundation.CFRunLoopSource;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketCreateWithNative(param1: CoreFoundation.CFAllocator, param2: Swift.Int32, param3: Swift.UInt, param4: CoreFoundation.CFSocketCallBack, param5: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFSocket;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketCreateWithSocketSignature(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.UInt, param4: CoreFoundation.CFSocketCallBack, param5: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFSocket;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketDisableCallBacks(param1: CoreFoundation.CFSocket, param2: Swift.UInt): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketEnableCallBacks(param1: CoreFoundation.CFSocket, param2: Swift.UInt): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketGetContext(param1: CoreFoundation.CFSocket, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
export function CFSocketGetDefaultNameRegistryPortNumber(): Swift.UInt16;
/**
 * @paramLabel _
 */
export function CFSocketGetNative(param1: CoreFoundation.CFSocket): Swift.Int32;
/**
 * @paramLabel _
 */
export function CFSocketGetSocketFlags(param1: CoreFoundation.CFSocket): Swift.UInt;
export function CFSocketGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFSocketInvalidate(param1: CoreFoundation.CFSocket): void;
/**
 * @paramLabel _
 */
export function CFSocketIsValid(param1: CoreFoundation.CFSocket): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketRegisterSocketSignature(param1: Swift.UnsafePointer<Swift.UnsafePointer>, param2: Swift.Double, param3: CoreFoundation.CFString, param4: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFSocketError;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketRegisterValue(param1: Swift.UnsafePointer<Swift.UnsafePointer>, param2: Swift.Double, param3: CoreFoundation.CFString, param4: CoreFoundation.CFPropertyList): CoreFoundation.CFSocketError;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketSendData(param1: CoreFoundation.CFSocket, param2: CoreFoundation.CFData, param3: CoreFoundation.CFData, param4: Swift.Double): CoreFoundation.CFSocketError;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketSetAddress(param1: CoreFoundation.CFSocket, param2: CoreFoundation.CFData): CoreFoundation.CFSocketError;
/**
 * @paramLabel _
 */
export function CFSocketSetDefaultNameRegistryPortNumber(param1: Swift.UInt16): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketSetSocketFlags(param1: CoreFoundation.CFSocket, param2: Swift.UInt): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFSocketUnregister(param1: Swift.UnsafePointer<Swift.UnsafePointer>, param2: Swift.Double, param3: CoreFoundation.CFString): CoreFoundation.CFSocketError;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStreamCreateBoundPair(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStreamCreatePairWithPeerSocketSignature(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStreamCreatePairWithSocket(param1: CoreFoundation.CFAllocator, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStreamCreatePairWithSocketToHost(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringAppend(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringAppendCString(param1: CoreFoundation.CFMutableString, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringAppendCharacters(param1: CoreFoundation.CFMutableString, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringAppendFormatAndArguments(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFDictionary, param3: CoreFoundation.CFString, param4: Swift.CVaListPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringAppendPascalString(param1: CoreFoundation.CFMutableString, param2: Darwin.ConstStr255Param, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCapitalize(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFLocale): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCompare(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFStringCompareFlags): CoreFoundation.CFComparisonResult;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCompareWithOptions(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFRange, param4: CoreFoundation.CFStringCompareFlags): CoreFoundation.CFComparisonResult;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCompareWithOptionsAndLocale(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFRange, param4: CoreFoundation.CFStringCompareFlags, param5: CoreFoundation.CFLocale): CoreFoundation.CFComparisonResult;
/**
 * @paramLabel _
 */
export function CFStringConvertEncodingToIANACharSetName(param1: Swift.UInt32): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFStringConvertEncodingToNSStringEncoding(param1: Swift.UInt32): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFStringConvertEncodingToWindowsCodepage(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CFStringConvertIANACharSetNameToEncoding(param1: CoreFoundation.CFString): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CFStringConvertNSStringEncodingToEncoding(param1: Swift.UInt): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CFStringConvertWindowsCodepageToEncoding(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateArrayBySeparatingStrings(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateArrayWithFindResults(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFRange, param5: CoreFoundation.CFStringCompareFlags): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateByCombiningStrings(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFArray, param3: CoreFoundation.CFString): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateCopy(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateExternalRepresentation(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: Swift.UInt32, param4: Swift.UInt8): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateFromExternalRepresentation(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFData, param3: Swift.UInt32): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateMutable(param1: CoreFoundation.CFAllocator, param2: Swift.Int): CoreFoundation.CFMutableString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateMutableCopy(param1: CoreFoundation.CFAllocator, param2: Swift.Int, param3: CoreFoundation.CFString): CoreFoundation.CFMutableString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateMutableWithExternalCharactersNoCopy(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int, param4: Swift.Int, param5: CoreFoundation.CFAllocator): CoreFoundation.CFMutableString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithBytes(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int, param4: Swift.UInt32, param5: Swift.Bool): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithBytesNoCopy(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int, param4: Swift.UInt32, param5: Swift.Bool, param6: CoreFoundation.CFAllocator): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithCString(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.UInt32): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithCStringNoCopy(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.UInt32, param4: CoreFoundation.CFAllocator): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithCharacters(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithCharactersNoCopy(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int, param4: CoreFoundation.CFAllocator): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithFileSystemRepresentation(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithFormatAndArguments(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFDictionary, param3: CoreFoundation.CFString, param4: Swift.CVaListPointer): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithPascalString(param1: CoreFoundation.CFAllocator, param2: Darwin.ConstStr255Param, param3: Swift.UInt32): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithPascalStringNoCopy(param1: CoreFoundation.CFAllocator, param2: Darwin.ConstStr255Param, param3: Swift.UInt32, param4: CoreFoundation.CFAllocator): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringCreateWithSubstring(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFRange): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringDelete(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFRange): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringFind(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFStringCompareFlags): CoreFoundation.CFRange;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringFindAndReplace(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFRange, param5: CoreFoundation.CFStringCompareFlags): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringFindCharacterFromSet(param1: CoreFoundation.CFString, param2: CoreFoundation.CFCharacterSet, param3: CoreFoundation.CFRange, param4: CoreFoundation.CFStringCompareFlags, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringFindWithOptions(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFRange, param4: CoreFoundation.CFStringCompareFlags, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringFindWithOptionsAndLocale(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString, param3: CoreFoundation.CFRange, param4: CoreFoundation.CFStringCompareFlags, param5: CoreFoundation.CFLocale, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringFold(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFStringCompareFlags, param3: CoreFoundation.CFLocale): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetBytes(param1: CoreFoundation.CFString, param2: CoreFoundation.CFRange, param3: Swift.UInt32, param4: Swift.UInt8, param5: Swift.Bool, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param7: Swift.Int, param8: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetCString(param1: CoreFoundation.CFString, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int, param4: Swift.UInt32): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetCStringPtr(param1: CoreFoundation.CFString, param2: Swift.UInt32): Swift.UnsafePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetCharacterAtIndex(param1: CoreFoundation.CFString, param2: Swift.Int): Swift.UInt16;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetCharacterFromInlineBuffer(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param2: Swift.Int): Swift.UInt16;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetCharacters(param1: CoreFoundation.CFString, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFStringGetCharactersPtr(param1: CoreFoundation.CFString): Swift.UnsafePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 */
export function CFStringGetDoubleValue(param1: CoreFoundation.CFString): Swift.Double;
/**
 * @paramLabel _
 */
export function CFStringGetFastestEncoding(param1: CoreFoundation.CFString): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetFileSystemRepresentation(param1: CoreFoundation.CFString, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetHyphenationLocationBeforeIndex(param1: CoreFoundation.CFString, param2: Swift.Int, param3: CoreFoundation.CFRange, param4: Swift.UInt, param5: CoreFoundation.CFLocale, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Int;
/**
 * @paramLabel _
 */
export function CFStringGetIntValue(param1: CoreFoundation.CFString): Swift.Int32;
/**
 * @paramLabel _
 */
export function CFStringGetLength(param1: CoreFoundation.CFString): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetLineBounds(param1: CoreFoundation.CFString, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
export function CFStringGetListOfAvailableEncodings(): Swift.UnsafePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetLongCharacterForSurrogatePair(param1: Swift.UInt16, param2: Swift.UInt16): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetMaximumSizeForEncoding(param1: Swift.Int, param2: Swift.UInt32): Swift.Int;
/**
 * @paramLabel _
 */
export function CFStringGetMaximumSizeOfFileSystemRepresentation(param1: CoreFoundation.CFString): Swift.Int;
/**
 * @paramLabel _
 */
export function CFStringGetMostCompatibleMacStringEncoding(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CFStringGetNameOfEncoding(param1: Swift.UInt32): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetParagraphBounds(param1: CoreFoundation.CFString, param2: CoreFoundation.CFRange, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetPascalString(param1: CoreFoundation.CFString, param2: Darwin.StringPtr, param3: Swift.Int, param4: Swift.UInt32): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetPascalStringPtr(param1: CoreFoundation.CFString, param2: Swift.UInt32): Darwin.ConstStringPtr;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetRangeOfComposedCharactersAtIndex(param1: CoreFoundation.CFString, param2: Swift.Int): CoreFoundation.CFRange;
/**
 * @paramLabel _
 */
export function CFStringGetSmallestEncoding(param1: CoreFoundation.CFString): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringGetSurrogatePairForLongCharacter(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
export function CFStringGetSystemEncoding(): Swift.UInt32;
export function CFStringGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringHasPrefix(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringHasSuffix(param1: CoreFoundation.CFString, param2: CoreFoundation.CFString): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringInitInlineBuffer(param1: CoreFoundation.CFString, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: CoreFoundation.CFRange): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringInsert(param1: CoreFoundation.CFMutableString, param2: Swift.Int, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 */
export function CFStringIsEncodingAvailable(param1: Swift.UInt32): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFStringIsHyphenationAvailableForLocale(param1: CoreFoundation.CFLocale): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFStringIsSurrogateHighCharacter(param1: Swift.UInt16): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFStringIsSurrogateLowCharacter(param1: Swift.UInt16): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringLowercase(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFLocale): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringNormalize(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFStringNormalizationForm): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringPad(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFString, param3: Swift.Int, param4: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringReplace(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFRange, param3: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringReplaceAll(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringSetExternalCharactersNoCopy(param1: CoreFoundation.CFMutableString, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int, param4: Swift.Int): void;
/**
 * @paramLabel _
 */
export function CFStringTokenizerAdvanceToNextToken(param1: CoreFoundation.CFStringTokenizer): CoreFoundation.CFStringTokenizerTokenType;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringTokenizerCopyBestStringLanguage(param1: CoreFoundation.CFString, param2: CoreFoundation.CFRange): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringTokenizerCopyCurrentTokenAttribute(param1: CoreFoundation.CFStringTokenizer, param2: Swift.UInt): CoreFoundation.CFTypeRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringTokenizerCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFRange, param4: Swift.UInt, param5: CoreFoundation.CFLocale): CoreFoundation.CFStringTokenizer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringTokenizerGetCurrentSubTokens(param1: CoreFoundation.CFStringTokenizer, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int, param4: CoreFoundation.CFMutableArray): Swift.Int;
/**
 * @paramLabel _
 */
export function CFStringTokenizerGetCurrentTokenRange(param1: CoreFoundation.CFStringTokenizer): CoreFoundation.CFRange;
export function CFStringTokenizerGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringTokenizerGoToTokenAtIndex(param1: CoreFoundation.CFStringTokenizer, param2: Swift.Int): CoreFoundation.CFStringTokenizerTokenType;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringTokenizerSetString(param1: CoreFoundation.CFStringTokenizer, param2: CoreFoundation.CFString, param3: CoreFoundation.CFRange): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringTransform(param1: CoreFoundation.CFMutableString, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: CoreFoundation.CFString, param4: Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringTrim(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 */
export function CFStringTrimWhitespace(param1: CoreFoundation.CFMutableString): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFStringUppercase(param1: CoreFoundation.CFMutableString, param2: CoreFoundation.CFLocale): void;
/**
 * @paramLabel _
 */
export function CFSwapInt16(param1: Swift.UInt16): Swift.UInt16;
/**
 * @paramLabel _
 */
export function CFSwapInt16BigToHost(param1: Swift.UInt16): Swift.UInt16;
/**
 * @paramLabel _
 */
export function CFSwapInt16HostToBig(param1: Swift.UInt16): Swift.UInt16;
/**
 * @paramLabel _
 */
export function CFSwapInt16HostToLittle(param1: Swift.UInt16): Swift.UInt16;
/**
 * @paramLabel _
 */
export function CFSwapInt16LittleToHost(param1: Swift.UInt16): Swift.UInt16;
/**
 * @paramLabel _
 */
export function CFSwapInt32(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CFSwapInt32BigToHost(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CFSwapInt32HostToBig(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CFSwapInt32HostToLittle(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CFSwapInt32LittleToHost(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 */
export function CFSwapInt64(param1: Swift.UInt64): Swift.UInt64;
/**
 * @paramLabel _
 */
export function CFSwapInt64BigToHost(param1: Swift.UInt64): Swift.UInt64;
/**
 * @paramLabel _
 */
export function CFSwapInt64HostToBig(param1: Swift.UInt64): Swift.UInt64;
/**
 * @paramLabel _
 */
export function CFSwapInt64HostToLittle(param1: Swift.UInt64): Swift.UInt64;
/**
 * @paramLabel _
 */
export function CFSwapInt64LittleToHost(param1: Swift.UInt64): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTimeZoneCopyAbbreviation(param1: CoreFoundation.CFTimeZone, param2: Swift.Double): CoreFoundation.CFString;
export function CFTimeZoneCopyAbbreviationDictionary(): CoreFoundation.CFDictionary;
export function CFTimeZoneCopyDefault(): CoreFoundation.CFTimeZone;
export function CFTimeZoneCopyKnownNames(): CoreFoundation.CFArray;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFTimeZoneCopyLocalizedName(param1: CoreFoundation.CFTimeZone, param2: CoreFoundation.CFTimeZoneNameStyle, param3: CoreFoundation.CFLocale): CoreFoundation.CFString;
export function CFTimeZoneCopySystem(): CoreFoundation.CFTimeZone;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFTimeZoneCreate(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFData): CoreFoundation.CFTimeZone;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFTimeZoneCreateWithName(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: Swift.Bool): CoreFoundation.CFTimeZone;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTimeZoneCreateWithTimeIntervalFromGMT(param1: CoreFoundation.CFAllocator, param2: Swift.Double): CoreFoundation.CFTimeZone;
/**
 * @paramLabel _
 */
export function CFTimeZoneGetData(param1: CoreFoundation.CFTimeZone): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTimeZoneGetDaylightSavingTimeOffset(param1: CoreFoundation.CFTimeZone, param2: Swift.Double): Swift.Double;
/**
 * @paramLabel _
 */
export function CFTimeZoneGetName(param1: CoreFoundation.CFTimeZone): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTimeZoneGetNextDaylightSavingTimeTransition(param1: CoreFoundation.CFTimeZone, param2: Swift.Double): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTimeZoneGetSecondsFromGMT(param1: CoreFoundation.CFTimeZone, param2: Swift.Double): Swift.Double;
export function CFTimeZoneGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTimeZoneIsDaylightSavingTime(param1: CoreFoundation.CFTimeZone, param2: Swift.Double): Swift.Bool;
export function CFTimeZoneResetSystem(): void;
/**
 * @paramLabel _
 */
export function CFTimeZoneSetAbbreviationDictionary(param1: CoreFoundation.CFDictionary): void;
/**
 * @paramLabel _
 */
export function CFTimeZoneSetDefault(param1: CoreFoundation.CFTimeZone): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTreeAppendChild(param1: CoreFoundation.CFTree, param2: CoreFoundation.CFTree): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFTreeApplyFunctionToChildren(param1: CoreFoundation.CFTree, param2: , param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTreeCreate(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFTree;
/**
 * @paramLabel _
 */
export function CFTreeFindRoot(param1: CoreFoundation.CFTree): CoreFoundation.CFTree;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTreeGetChildAtIndex(param1: CoreFoundation.CFTree, param2: Swift.Int): CoreFoundation.CFTree;
/**
 * @paramLabel _
 */
export function CFTreeGetChildCount(param1: CoreFoundation.CFTree): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTreeGetChildren(param1: CoreFoundation.CFTree, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTreeGetContext(param1: CoreFoundation.CFTree, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function CFTreeGetFirstChild(param1: CoreFoundation.CFTree): CoreFoundation.CFTree;
/**
 * @paramLabel _
 */
export function CFTreeGetNextSibling(param1: CoreFoundation.CFTree): CoreFoundation.CFTree;
/**
 * @paramLabel _
 */
export function CFTreeGetParent(param1: CoreFoundation.CFTree): CoreFoundation.CFTree;
export function CFTreeGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTreeInsertSibling(param1: CoreFoundation.CFTree, param2: CoreFoundation.CFTree): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTreePrependChild(param1: CoreFoundation.CFTree, param2: CoreFoundation.CFTree): void;
/**
 * @paramLabel _
 */
export function CFTreeRemove(param1: CoreFoundation.CFTree): void;
/**
 * @paramLabel _
 */
export function CFTreeRemoveAllChildren(param1: CoreFoundation.CFTree): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFTreeSetContext(param1: CoreFoundation.CFTree, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFTreeSortChildren(param1: CoreFoundation.CFTree, param2: CoreFoundation.CFComparatorFunction, param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 */
export function CFURLCanBeDecomposed(param1: CoreFoundation.CFURL): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFURLClearResourcePropertyCache(param1: CoreFoundation.CFURL): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLClearResourcePropertyCacheForKey(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 */
export function CFURLCopyAbsoluteURL(param1: CoreFoundation.CFURL): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCopyFileSystemPath(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFURLPathStyle): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCopyFragment(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFURLCopyHostName(param1: CoreFoundation.CFURL): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFURLCopyLastPathComponent(param1: CoreFoundation.CFURL): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFURLCopyNetLocation(param1: CoreFoundation.CFURL): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCopyParameterString(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFURLCopyPassword(param1: CoreFoundation.CFURL): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFURLCopyPath(param1: CoreFoundation.CFURL): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFURLCopyPathExtension(param1: CoreFoundation.CFURL): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCopyQueryString(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCopyResourcePropertiesForKeys(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFArray, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCopyResourcePropertyForKey(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString, param3: Swift.UnsafeMutableRawPointer, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFURLCopyResourceSpecifier(param1: CoreFoundation.CFURL): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFURLCopyScheme(param1: CoreFoundation.CFURL): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCopyStrictPath(param1: CoreFoundation.CFURL, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function CFURLCopyUserName(param1: CoreFoundation.CFURL): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateAbsoluteURLWithBytes(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int, param4: Swift.UInt32, param5: CoreFoundation.CFURL, param6: Swift.Bool): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateBookmarkData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL, param3: CoreFoundation.CFURLBookmarkCreationOptions, param4: CoreFoundation.CFArray, param5: CoreFoundation.CFURL, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateBookmarkDataFromFile(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateByResolvingBookmarkData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFData, param3: CoreFoundation.CFURLBookmarkResolutionOptions, param4: CoreFoundation.CFURL, param5: CoreFoundation.CFArray, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param7: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateCopyAppendingPathComponent(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL, param3: CoreFoundation.CFString, param4: Swift.Bool): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateCopyAppendingPathExtension(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL, param3: CoreFoundation.CFString): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateCopyDeletingLastPathComponent(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateCopyDeletingPathExtension(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL, param3: Swift.UInt32, param4: Swift.Bool): CoreFoundation.CFData;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateFilePathURL(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateFileReferenceURL(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateFromFileSystemRepresentation(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int, param4: Swift.Bool): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateFromFileSystemRepresentationRelativeToBase(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int, param4: Swift.Bool, param5: CoreFoundation.CFURL): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateResourcePropertiesForKeysFromBookmarkData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFArray, param3: CoreFoundation.CFData): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateResourcePropertyForKeyFromBookmarkData(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFData): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateStringByAddingPercentEscapes(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: CoreFoundation.CFString, param5: Swift.UInt32): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateStringByReplacingPercentEscapes(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateStringByReplacingPercentEscapesUsingEncoding(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFString, param4: Swift.UInt32): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateWithBytes(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int, param4: Swift.UInt32, param5: CoreFoundation.CFURL): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateWithFileSystemPath(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFURLPathStyle, param4: Swift.Bool): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateWithFileSystemPathRelativeToBase(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFURLPathStyle, param4: Swift.Bool, param5: CoreFoundation.CFURL): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLCreateWithString(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString, param3: CoreFoundation.CFURL): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLEnumeratorCreateForDirectoryURL(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL, param3: CoreFoundation.CFURLEnumeratorOptions, param4: CoreFoundation.CFArray): CoreFoundation.CFURLEnumerator;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLEnumeratorCreateForMountedVolumes(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURLEnumeratorOptions, param3: CoreFoundation.CFArray): CoreFoundation.CFURLEnumerator;
/**
 * @paramLabel _
 */
export function CFURLEnumeratorGetDescendentLevel(param1: CoreFoundation.CFURLEnumerator): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLEnumeratorGetNextURL(param1: CoreFoundation.CFURLEnumerator, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFURLEnumeratorResult;
export function CFURLEnumeratorGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFURLEnumeratorSkipDescendents(param1: CoreFoundation.CFURLEnumerator): void;
/**
 * @paramLabel _
 */
export function CFURLGetBaseURL(param1: CoreFoundation.CFURL): CoreFoundation.CFURL;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLGetByteRangeForComponent(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFURLComponentType, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): CoreFoundation.CFRange;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLGetBytes(param1: CoreFoundation.CFURL, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLGetFileSystemRepresentation(param1: CoreFoundation.CFURL, param2: Swift.Bool, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFURLGetPortNumber(param1: CoreFoundation.CFURL): Swift.Int32;
/**
 * @paramLabel _
 */
export function CFURLGetString(param1: CoreFoundation.CFURL): CoreFoundation.CFString;
export function CFURLGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFURLHasDirectoryPath(param1: CoreFoundation.CFURL): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFURLIsFileReferenceURL(param1: CoreFoundation.CFURL): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLResourceIsReachable(param1: CoreFoundation.CFURL, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLSetResourcePropertiesForKeys(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFDictionary, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLSetResourcePropertyForKey(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString, param3: CoreFoundation.CFTypeRef, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLSetTemporaryResourcePropertyForKey(param1: CoreFoundation.CFURL, param2: CoreFoundation.CFString, param3: CoreFoundation.CFTypeRef): void;
/**
 * @paramLabel _
 */
export function CFURLStartAccessingSecurityScopedResource(param1: CoreFoundation.CFURL): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFURLStopAccessingSecurityScopedResource(param1: CoreFoundation.CFURL): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFURLWriteBookmarkDataToFile(param1: CoreFoundation.CFData, param2: CoreFoundation.CFURL, param3: Swift.UInt, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFUUIDCreate(param1: CoreFoundation.CFAllocator): CoreFoundation.CFUUID;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFUUIDCreateFromString(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFString): CoreFoundation.CFUUID;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFUUIDCreateFromUUIDBytes(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFUUIDBytes): CoreFoundation.CFUUID;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFUUIDCreateString(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFUUID): CoreFoundation.CFString;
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
 * @paramLabel _
 * @paramLabel _
 */
export function CFUUIDCreateWithBytes(param1: CoreFoundation.CFAllocator, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt8, param6: Swift.UInt8, param7: Swift.UInt8, param8: Swift.UInt8, param9: Swift.UInt8, param10: Swift.UInt8, param11: Swift.UInt8, param12: Swift.UInt8, param13: Swift.UInt8, param14: Swift.UInt8, param15: Swift.UInt8, param16: Swift.UInt8, param17: Swift.UInt8): CoreFoundation.CFUUID;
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
 * @paramLabel _
 * @paramLabel _
 */
export function CFUUIDGetConstantUUIDWithBytes(param1: CoreFoundation.CFAllocator, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8, param5: Swift.UInt8, param6: Swift.UInt8, param7: Swift.UInt8, param8: Swift.UInt8, param9: Swift.UInt8, param10: Swift.UInt8, param11: Swift.UInt8, param12: Swift.UInt8, param13: Swift.UInt8, param14: Swift.UInt8, param15: Swift.UInt8, param16: Swift.UInt8, param17: Swift.UInt8): CoreFoundation.CFUUID;
export function CFUUIDGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFUUIDGetUUIDBytes(param1: CoreFoundation.CFUUID): CoreFoundation.CFUUIDBytes;
/**
 * @paramLabel _
 */
export function CFWriteStreamCanAcceptBytes(param1: CoreFoundation.CFWriteStream): Swift.Bool;
/**
 * @paramLabel _
 */
export function CFWriteStreamClose(param1: CoreFoundation.CFWriteStream): void;
/**
 * @paramLabel _
 */
export function CFWriteStreamCopyDispatchQueue(param1: CoreFoundation.CFWriteStream): Dispatch.DispatchQueue;
/**
 * @paramLabel _
 */
export function CFWriteStreamCopyError(param1: CoreFoundation.CFWriteStream): CoreFoundation.CFError;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamCopyProperty(param1: CoreFoundation.CFWriteStream, param2: CoreFoundation.CFStreamPropertyKey): CoreFoundation.CFTypeRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamCreateWithAllocatedBuffers(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFAllocator): CoreFoundation.CFWriteStream;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamCreateWithBuffer(param1: CoreFoundation.CFAllocator, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int): CoreFoundation.CFWriteStream;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamCreateWithFile(param1: CoreFoundation.CFAllocator, param2: CoreFoundation.CFURL): CoreFoundation.CFWriteStream;
/**
 * @paramLabel _
 */
export function CFWriteStreamGetError(param1: CoreFoundation.CFWriteStream): CoreFoundation.CFStreamError;
/**
 * @paramLabel _
 */
export function CFWriteStreamGetStatus(param1: CoreFoundation.CFWriteStream): CoreFoundation.CFStreamStatus;
export function CFWriteStreamGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 */
export function CFWriteStreamOpen(param1: CoreFoundation.CFWriteStream): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamScheduleWithRunLoop(param1: CoreFoundation.CFWriteStream, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFRunLoopMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamSetClient(param1: CoreFoundation.CFWriteStream, param2: Swift.UInt, param3: CoreFoundation.CFWriteStreamClientCallBack, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamSetDispatchQueue(param1: CoreFoundation.CFWriteStream, param2: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamSetProperty(param1: CoreFoundation.CFWriteStream, param2: CoreFoundation.CFStreamPropertyKey, param3: CoreFoundation.CFTypeRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamUnscheduleFromRunLoop(param1: CoreFoundation.CFWriteStream, param2: CoreFoundation.CFRunLoop, param3: CoreFoundation.CFRunLoopMode): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function CFWriteStreamWrite(param1: CoreFoundation.CFWriteStream, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __CFRangeMake(param1: Swift.Int, param2: Swift.Int): CoreFoundation.CFRange;
/**
 * @paramLabel _
 */
export function __CFStringMakeConstantString(param1: Swift.UnsafePointer<Swift.UnsafePointer>): CoreFoundation.CFString;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function __assert_rtn(param1: Swift.UnsafePointer<Swift.UnsafePointer>, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.Never;
export var kCFAbsoluteTimeIntervalSince1904: Swift.Double
export var kCFAbsoluteTimeIntervalSince1970: Swift.Double
export var kCFAllocatorDefault: CoreFoundation.CFAllocator
export var kCFAllocatorMalloc: CoreFoundation.CFAllocator
export var kCFAllocatorMallocZone: CoreFoundation.CFAllocator
export var kCFAllocatorNull: CoreFoundation.CFAllocator
export var kCFAllocatorSystemDefault: CoreFoundation.CFAllocator
export var kCFAllocatorUseContext: CoreFoundation.CFAllocator
export var kCFBooleanFalse: CoreFoundation.CFBoolean
export var kCFBooleanTrue: CoreFoundation.CFBoolean
export var kCFBundleDevelopmentRegionKey: CoreFoundation.CFString
export var kCFBundleExecutableArchitectureARM64: Swift.Int
export var kCFBundleExecutableArchitectureI386: Swift.Int
export var kCFBundleExecutableArchitecturePPC: Swift.Int
export var kCFBundleExecutableArchitecturePPC64: Swift.Int
export var kCFBundleExecutableArchitectureX86_64: Swift.Int
export var kCFBundleExecutableKey: CoreFoundation.CFString
export var kCFBundleIdentifierKey: CoreFoundation.CFString
export var kCFBundleInfoDictionaryVersionKey: CoreFoundation.CFString
export var kCFBundleLocalizationsKey: CoreFoundation.CFString
export var kCFBundleNameKey: CoreFoundation.CFString
export var kCFBundleVersionKey: CoreFoundation.CFString
export var kCFCalendarComponentsWrap: Swift.UInt
export var kCFCopyStringBagCallBacks: CoreFoundation.CFBagCallBacks
export var kCFCopyStringDictionaryKeyCallBacks: CoreFoundation.CFDictionaryKeyCallBacks
export var kCFCopyStringSetCallBacks: CoreFoundation.CFSetCallBacks
export var kCFCoreFoundationVersionNumber: Swift.Double
export var kCFErrorDescriptionKey: CoreFoundation.CFString
export var kCFErrorDomainCocoa: CoreFoundation.CFString
export var kCFErrorDomainMach: CoreFoundation.CFString
export var kCFErrorDomainOSStatus: CoreFoundation.CFString
export var kCFErrorDomainPOSIX: CoreFoundation.CFString
export var kCFErrorFilePathKey: CoreFoundation.CFString
export var kCFErrorLocalizedDescriptionKey: CoreFoundation.CFString
export var kCFErrorLocalizedFailureKey: CoreFoundation.CFString
export var kCFErrorLocalizedFailureReasonKey: CoreFoundation.CFString
export var kCFErrorLocalizedRecoverySuggestionKey: CoreFoundation.CFString
export var kCFErrorURLKey: CoreFoundation.CFString
export var kCFErrorUnderlyingErrorKey: CoreFoundation.CFString
export var kCFFileDescriptorReadCallBack: Swift.UInt
export var kCFFileDescriptorWriteCallBack: Swift.UInt
export var kCFMessagePortBecameInvalidError: Swift.Int32
export var kCFMessagePortIsInvalid: Swift.Int32
export var kCFMessagePortReceiveTimeout: Swift.Int32
export var kCFMessagePortSendTimeout: Swift.Int32
export var kCFMessagePortSuccess: Swift.Int32
export var kCFMessagePortTransportError: Swift.Int32
export var kCFNotFound: Swift.Int
export var kCFNotificationDeliverImmediately: Swift.UInt
export var kCFNotificationPostToAllSessions: Swift.UInt
export var kCFNull: CoreFoundation.CFNull
export var kCFNumberNaN: CoreFoundation.CFNumber
export var kCFNumberNegativeInfinity: CoreFoundation.CFNumber
export var kCFNumberPositiveInfinity: CoreFoundation.CFNumber
export var kCFPlugInDynamicRegisterFunctionKey: CoreFoundation.CFString
export var kCFPlugInDynamicRegistrationKey: CoreFoundation.CFString
export var kCFPlugInFactoriesKey: CoreFoundation.CFString
export var kCFPlugInTypesKey: CoreFoundation.CFString
export var kCFPlugInUnloadFunctionKey: CoreFoundation.CFString
export var kCFPreferencesAnyApplication: CoreFoundation.CFString
export var kCFPreferencesAnyHost: CoreFoundation.CFString
export var kCFPreferencesAnyUser: CoreFoundation.CFString
export var kCFPreferencesCurrentApplication: CoreFoundation.CFString
export var kCFPreferencesCurrentHost: CoreFoundation.CFString
export var kCFPreferencesCurrentUser: CoreFoundation.CFString
export var kCFPropertyListReadCorruptError: Swift.Int
export var kCFPropertyListReadStreamError: Swift.Int
export var kCFPropertyListReadUnknownVersionError: Swift.Int
export var kCFPropertyListWriteStreamError: Swift.Int
export var kCFSocketAutomaticallyReenableAcceptCallBack: Swift.UInt
export var kCFSocketAutomaticallyReenableDataCallBack: Swift.UInt
export var kCFSocketAutomaticallyReenableReadCallBack: Swift.UInt
export var kCFSocketAutomaticallyReenableWriteCallBack: Swift.UInt
export var kCFSocketCloseOnInvalidate: Swift.UInt
export var kCFSocketCommandKey: CoreFoundation.CFString
export var kCFSocketErrorKey: CoreFoundation.CFString
export var kCFSocketLeaveErrors: Swift.UInt
export var kCFSocketNameKey: CoreFoundation.CFString
export var kCFSocketRegisterCommand: CoreFoundation.CFString
export var kCFSocketResultKey: CoreFoundation.CFString
export var kCFSocketRetrieveCommand: CoreFoundation.CFString
export var kCFSocketValueKey: CoreFoundation.CFString
export var kCFStreamErrorDomainSOCKS: Swift.Int32
export var kCFStreamErrorDomainSSL: Swift.Int32
export var kCFStreamPropertySOCKSPassword: CoreFoundation.CFString
export var kCFStreamPropertySOCKSProxy: CoreFoundation.CFString
export var kCFStreamPropertySOCKSProxyHost: CoreFoundation.CFString
export var kCFStreamPropertySOCKSProxyPort: CoreFoundation.CFString
export var kCFStreamPropertySOCKSUser: CoreFoundation.CFString
export var kCFStreamPropertySOCKSVersion: CoreFoundation.CFString
export var kCFStreamPropertyShouldCloseNativeSocket: CoreFoundation.CFString
export var kCFStreamPropertySocketSecurityLevel: CoreFoundation.CFString
export var kCFStreamSocketSOCKSVersion4: CoreFoundation.CFString
export var kCFStreamSocketSOCKSVersion5: CoreFoundation.CFString
export var kCFStreamSocketSecurityLevelNegotiatedSSL: CoreFoundation.CFString
export var kCFStreamSocketSecurityLevelNone: CoreFoundation.CFString
export var kCFStreamSocketSecurityLevelSSLv2: CoreFoundation.CFString
export var kCFStreamSocketSecurityLevelSSLv3: CoreFoundation.CFString
export var kCFStreamSocketSecurityLevelTLSv1: CoreFoundation.CFString
export var kCFStringBinaryHeapCallBacks: CoreFoundation.CFBinaryHeapCallBacks
export var kCFStringTokenizerAttributeLanguage: Swift.UInt
export var kCFStringTokenizerAttributeLatinTranscription: Swift.UInt
export var kCFStringTokenizerUnitLineBreak: Swift.UInt
export var kCFStringTokenizerUnitParagraph: Swift.UInt
export var kCFStringTokenizerUnitSentence: Swift.UInt
export var kCFStringTokenizerUnitWord: Swift.UInt
export var kCFStringTokenizerUnitWordBoundary: Swift.UInt
export var kCFStringTransformFullwidthHalfwidth: CoreFoundation.CFString
export var kCFStringTransformHiraganaKatakana: CoreFoundation.CFString
export var kCFStringTransformLatinArabic: CoreFoundation.CFString
export var kCFStringTransformLatinCyrillic: CoreFoundation.CFString
export var kCFStringTransformLatinGreek: CoreFoundation.CFString
export var kCFStringTransformLatinHangul: CoreFoundation.CFString
export var kCFStringTransformLatinHebrew: CoreFoundation.CFString
export var kCFStringTransformLatinHiragana: CoreFoundation.CFString
export var kCFStringTransformLatinKatakana: CoreFoundation.CFString
export var kCFStringTransformLatinThai: CoreFoundation.CFString
export var kCFStringTransformMandarinLatin: CoreFoundation.CFString
export var kCFStringTransformStripCombiningMarks: CoreFoundation.CFString
export var kCFStringTransformStripDiacritics: CoreFoundation.CFString
export var kCFStringTransformToLatin: CoreFoundation.CFString
export var kCFStringTransformToUnicodeName: CoreFoundation.CFString
export var kCFStringTransformToXMLHex: CoreFoundation.CFString
export var kCFTypeArrayCallBacks: CoreFoundation.CFArrayCallBacks
export var kCFTypeBagCallBacks: CoreFoundation.CFBagCallBacks
export var kCFTypeDictionaryKeyCallBacks: CoreFoundation.CFDictionaryKeyCallBacks
export var kCFTypeDictionaryValueCallBacks: CoreFoundation.CFDictionaryValueCallBacks
export var kCFTypeSetCallBacks: CoreFoundation.CFSetCallBacks
export var kCFURLAddedToDirectoryDateKey: CoreFoundation.CFString
export var kCFURLAttributeModificationDateKey: CoreFoundation.CFString
export var kCFURLCanonicalPathKey: CoreFoundation.CFString
export var kCFURLContentAccessDateKey: CoreFoundation.CFString
export var kCFURLContentModificationDateKey: CoreFoundation.CFString
export var kCFURLCreationDateKey: CoreFoundation.CFString
export var kCFURLCustomIconKey: CoreFoundation.CFString
export var kCFURLDocumentIdentifierKey: CoreFoundation.CFString
export var kCFURLEffectiveIconKey: CoreFoundation.CFString
export var kCFURLFileAllocatedSizeKey: CoreFoundation.CFString
export var kCFURLFileContentIdentifierKey: CoreFoundation.CFString
export var kCFURLFileProtectionComplete: CoreFoundation.CFString
export var kCFURLFileProtectionCompleteUnlessOpen: CoreFoundation.CFString
export var kCFURLFileProtectionCompleteUntilFirstUserAuthentication: CoreFoundation.CFString
export var kCFURLFileProtectionKey: CoreFoundation.CFString
export var kCFURLFileProtectionNone: CoreFoundation.CFString
export var kCFURLFileResourceIdentifierKey: CoreFoundation.CFString
export var kCFURLFileResourceTypeBlockSpecial: CoreFoundation.CFString
export var kCFURLFileResourceTypeCharacterSpecial: CoreFoundation.CFString
export var kCFURLFileResourceTypeDirectory: CoreFoundation.CFString
export var kCFURLFileResourceTypeKey: CoreFoundation.CFString
export var kCFURLFileResourceTypeNamedPipe: CoreFoundation.CFString
export var kCFURLFileResourceTypeRegular: CoreFoundation.CFString
export var kCFURLFileResourceTypeSocket: CoreFoundation.CFString
export var kCFURLFileResourceTypeSymbolicLink: CoreFoundation.CFString
export var kCFURLFileResourceTypeUnknown: CoreFoundation.CFString
export var kCFURLFileSecurityKey: CoreFoundation.CFString
export var kCFURLFileSizeKey: CoreFoundation.CFString
export var kCFURLGenerationIdentifierKey: CoreFoundation.CFString
export var kCFURLHasHiddenExtensionKey: CoreFoundation.CFString
export var kCFURLIsAliasFileKey: CoreFoundation.CFString
export var kCFURLIsApplicationKey: CoreFoundation.CFString
export var kCFURLIsDirectoryKey: CoreFoundation.CFString
export var kCFURLIsExcludedFromBackupKey: CoreFoundation.CFString
export var kCFURLIsExecutableKey: CoreFoundation.CFString
export var kCFURLIsHiddenKey: CoreFoundation.CFString
export var kCFURLIsMountTriggerKey: CoreFoundation.CFString
export var kCFURLIsPackageKey: CoreFoundation.CFString
export var kCFURLIsPurgeableKey: CoreFoundation.CFString
export var kCFURLIsReadableKey: CoreFoundation.CFString
export var kCFURLIsRegularFileKey: CoreFoundation.CFString
export var kCFURLIsSparseKey: CoreFoundation.CFString
export var kCFURLIsSymbolicLinkKey: CoreFoundation.CFString
export var kCFURLIsSystemImmutableKey: CoreFoundation.CFString
export var kCFURLIsUbiquitousItemKey: CoreFoundation.CFString
export var kCFURLIsUserImmutableKey: CoreFoundation.CFString
export var kCFURLIsVolumeKey: CoreFoundation.CFString
export var kCFURLIsWritableKey: CoreFoundation.CFString
export var kCFURLKeysOfUnsetValuesKey: CoreFoundation.CFString
export var kCFURLLabelColorKey: CoreFoundation.CFString
export var kCFURLLabelNumberKey: CoreFoundation.CFString
export var kCFURLLinkCountKey: CoreFoundation.CFString
export var kCFURLLocalizedLabelKey: CoreFoundation.CFString
export var kCFURLLocalizedNameKey: CoreFoundation.CFString
export var kCFURLLocalizedTypeDescriptionKey: CoreFoundation.CFString
export var kCFURLMayHaveExtendedAttributesKey: CoreFoundation.CFString
export var kCFURLMayShareFileContentKey: CoreFoundation.CFString
export var kCFURLNameKey: CoreFoundation.CFString
export var kCFURLParentDirectoryURLKey: CoreFoundation.CFString
export var kCFURLPathKey: CoreFoundation.CFString
export var kCFURLPreferredIOBlockSizeKey: CoreFoundation.CFString
export var kCFURLTotalFileAllocatedSizeKey: CoreFoundation.CFString
export var kCFURLTotalFileSizeKey: CoreFoundation.CFString
export var kCFURLTypeIdentifierKey: CoreFoundation.CFString
export var kCFURLUbiquitousItemDownloadingErrorKey: CoreFoundation.CFString
export var kCFURLUbiquitousItemDownloadingStatusCurrent: CoreFoundation.CFString
export var kCFURLUbiquitousItemDownloadingStatusDownloaded: CoreFoundation.CFString
export var kCFURLUbiquitousItemDownloadingStatusKey: CoreFoundation.CFString
export var kCFURLUbiquitousItemDownloadingStatusNotDownloaded: CoreFoundation.CFString
export var kCFURLUbiquitousItemHasUnresolvedConflictsKey: CoreFoundation.CFString
export var kCFURLUbiquitousItemIsDownloadingKey: CoreFoundation.CFString
export var kCFURLUbiquitousItemIsExcludedFromSyncKey: CoreFoundation.CFString
export var kCFURLUbiquitousItemIsUploadedKey: CoreFoundation.CFString
export var kCFURLUbiquitousItemIsUploadingKey: CoreFoundation.CFString
export var kCFURLUbiquitousItemUploadingErrorKey: CoreFoundation.CFString
export var kCFURLVolumeAvailableCapacityForImportantUsageKey: CoreFoundation.CFString
export var kCFURLVolumeAvailableCapacityForOpportunisticUsageKey: CoreFoundation.CFString
export var kCFURLVolumeAvailableCapacityKey: CoreFoundation.CFString
export var kCFURLVolumeCreationDateKey: CoreFoundation.CFString
export var kCFURLVolumeIdentifierKey: CoreFoundation.CFString
export var kCFURLVolumeIsAutomountedKey: CoreFoundation.CFString
export var kCFURLVolumeIsBrowsableKey: CoreFoundation.CFString
export var kCFURLVolumeIsEjectableKey: CoreFoundation.CFString
export var kCFURLVolumeIsEncryptedKey: CoreFoundation.CFString
export var kCFURLVolumeIsInternalKey: CoreFoundation.CFString
export var kCFURLVolumeIsJournalingKey: CoreFoundation.CFString
export var kCFURLVolumeIsLocalKey: CoreFoundation.CFString
export var kCFURLVolumeIsReadOnlyKey: CoreFoundation.CFString
export var kCFURLVolumeIsRemovableKey: CoreFoundation.CFString
export var kCFURLVolumeIsRootFileSystemKey: CoreFoundation.CFString
export var kCFURLVolumeLocalizedFormatDescriptionKey: CoreFoundation.CFString
export var kCFURLVolumeLocalizedNameKey: CoreFoundation.CFString
export var kCFURLVolumeMaximumFileSizeKey: CoreFoundation.CFString
export var kCFURLVolumeNameKey: CoreFoundation.CFString
export var kCFURLVolumeResourceCountKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsAccessPermissionsKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsAdvisoryFileLockingKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsCasePreservedNamesKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsCaseSensitiveNamesKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsCompressionKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsExclusiveRenamingKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsExtendedSecurityKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsFileCloningKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsFileProtectionKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsHardLinksKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsImmutableFilesKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsJournalingKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsPersistentIDsKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsRenamingKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsRootDirectoryDatesKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsSparseFilesKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsSwapRenamingKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsSymbolicLinksKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsVolumeSizesKey: CoreFoundation.CFString
export var kCFURLVolumeSupportsZeroRunsKey: CoreFoundation.CFString
export var kCFURLVolumeTotalCapacityKey: CoreFoundation.CFString
export var kCFURLVolumeURLForRemountingKey: CoreFoundation.CFString
export var kCFURLVolumeURLKey: CoreFoundation.CFString
export var kCFURLVolumeUUIDStringKey: CoreFoundation.CFString
export var CGFLOAT_DEFINED: Swift.Int32
export var CGFLOAT_EPSILON: Swift.Double
export var CGFLOAT_IS_DOUBLE: Swift.Int32
export var CGFLOAT_MAX: Swift.Double
export var CGFLOAT_MIN: Swift.Double
export var COREFOUNDATION_CFPLUGINCOM_SEPARATE: Swift.Int32
export var ISA_PTRAUTH_DISCRIMINATOR: Swift.Int32
export var __COREFOUNDATION_CFFILESECURITY__: Swift.Int32
export var __COREFOUNDATION_CFURLENUMERATOR__: Swift.Int32
export var __COREFOUNDATION__: Swift.Int32
export var __kCFStringInlineBufferLength: Swift.Int32
export var kCFCoreFoundationVersionNumber10_0: Swift.Double
export var kCFCoreFoundationVersionNumber10_0_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_10: Swift.Double
export var kCFCoreFoundationVersionNumber10_10_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_10_2: Swift.Int32
export var kCFCoreFoundationVersionNumber10_10_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_10_4: Swift.Double
export var kCFCoreFoundationVersionNumber10_10_5: Swift.Double
export var kCFCoreFoundationVersionNumber10_10_Max: Swift.Int32
export var kCFCoreFoundationVersionNumber10_11: Swift.Int32
export var kCFCoreFoundationVersionNumber10_11_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_11_2: Swift.Double
export var kCFCoreFoundationVersionNumber10_11_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_11_4: Swift.Double
export var kCFCoreFoundationVersionNumber10_11_Max: Swift.Int32
export var kCFCoreFoundationVersionNumber10_1_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_1_2: Swift.Double
export var kCFCoreFoundationVersionNumber10_1_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_1_4: Swift.Double
export var kCFCoreFoundationVersionNumber10_2: Swift.Double
export var kCFCoreFoundationVersionNumber10_2_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_2_2: Swift.Double
export var kCFCoreFoundationVersionNumber10_2_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_2_4: Swift.Double
export var kCFCoreFoundationVersionNumber10_2_5: Swift.Double
export var kCFCoreFoundationVersionNumber10_2_6: Swift.Double
export var kCFCoreFoundationVersionNumber10_2_7: Swift.Double
export var kCFCoreFoundationVersionNumber10_2_8: Swift.Double
export var kCFCoreFoundationVersionNumber10_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_3_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_3_2: Swift.Double
export var kCFCoreFoundationVersionNumber10_3_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_3_4: Swift.Double
export var kCFCoreFoundationVersionNumber10_3_5: Swift.Double
export var kCFCoreFoundationVersionNumber10_3_6: Swift.Double
export var kCFCoreFoundationVersionNumber10_3_7: Swift.Double
export var kCFCoreFoundationVersionNumber10_3_8: Swift.Double
export var kCFCoreFoundationVersionNumber10_3_9: Swift.Double
export var kCFCoreFoundationVersionNumber10_4: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_10: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_11: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_2: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_4_Intel: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_4_PowerPC: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_5_Intel: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_5_PowerPC: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_6_Intel: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_6_PowerPC: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_7: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_8: Swift.Double
export var kCFCoreFoundationVersionNumber10_4_9: Swift.Double
export var kCFCoreFoundationVersionNumber10_5: Swift.Double
export var kCFCoreFoundationVersionNumber10_5_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_5_2: Swift.Double
export var kCFCoreFoundationVersionNumber10_5_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_5_4: Swift.Double
export var kCFCoreFoundationVersionNumber10_5_5: Swift.Double
export var kCFCoreFoundationVersionNumber10_5_6: Swift.Double
export var kCFCoreFoundationVersionNumber10_5_7: Swift.Double
export var kCFCoreFoundationVersionNumber10_5_8: Swift.Double
export var kCFCoreFoundationVersionNumber10_6: Swift.Double
export var kCFCoreFoundationVersionNumber10_6_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_6_2: Swift.Double
export var kCFCoreFoundationVersionNumber10_6_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_6_4: Swift.Double
export var kCFCoreFoundationVersionNumber10_6_5: Swift.Double
export var kCFCoreFoundationVersionNumber10_6_6: Swift.Double
export var kCFCoreFoundationVersionNumber10_6_7: Swift.Double
export var kCFCoreFoundationVersionNumber10_6_8: Swift.Double
export var kCFCoreFoundationVersionNumber10_7: Swift.Double
export var kCFCoreFoundationVersionNumber10_7_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_7_2: Swift.Double
export var kCFCoreFoundationVersionNumber10_7_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_7_4: Swift.Double
export var kCFCoreFoundationVersionNumber10_7_5: Swift.Double
export var kCFCoreFoundationVersionNumber10_8: Swift.Double
export var kCFCoreFoundationVersionNumber10_8_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_8_2: Swift.Double
export var kCFCoreFoundationVersionNumber10_8_3: Swift.Double
export var kCFCoreFoundationVersionNumber10_8_4: Swift.Double
export var kCFCoreFoundationVersionNumber10_9: Swift.Double
export var kCFCoreFoundationVersionNumber10_9_1: Swift.Double
export var kCFCoreFoundationVersionNumber10_9_2: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_4_0: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_4_1: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_4_2: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_4_3: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_5_0: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_5_1: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_6_0: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_6_1: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_7_0: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_7_1: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_8_0: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_8_1: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_8_2: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_8_3: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_8_4: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_8_x_Max: Swift.Int32
export var kCFCoreFoundationVersionNumber_iOS_9_0: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_9_1: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_9_2: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_9_3: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_9_4: Swift.Double
export var kCFCoreFoundationVersionNumber_iOS_9_x_Max: Swift.Int32
export var kCFCoreFoundationVersionNumber_iPhoneOS_2_0: Swift.Double
export var kCFCoreFoundationVersionNumber_iPhoneOS_2_1: Swift.Double
export var kCFCoreFoundationVersionNumber_iPhoneOS_2_2: Swift.Double
export var kCFCoreFoundationVersionNumber_iPhoneOS_3_0: Swift.Double
export var kCFCoreFoundationVersionNumber_iPhoneOS_3_1: Swift.Double
export var kCFCoreFoundationVersionNumber_iPhoneOS_3_2: Swift.Double
export var kCFStringEncodingInvalidId: Swift.UInt32