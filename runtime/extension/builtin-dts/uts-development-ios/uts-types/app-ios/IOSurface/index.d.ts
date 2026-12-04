export * from "./IOSurfaceSubsampling"
export * from "./IOSurfaceRef"
export * from "./IOSurfacePurgeabilityState"
export * from "./IOSurfacePropertyKey"
export * from "./IOSurfaceLockOptions"
export * from "./IOSurfaceComponentType"
export * from "./IOSurfaceComponentRange"
export * from "./IOSurfaceComponentName"
export * from "./IOSurface"

import * as IOSurface from 'IOSurface';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceAlignProperty(param1: CoreFoundation.CFString, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceAllowsPixelSizeCasting(param1: IOSurface.IOSurfaceRef): Swift.Bool;
/**
 * @paramLabel _
 */
export function IOSurfaceCopyAllValues(param1: IOSurface.IOSurfaceRef): CoreFoundation.CFDictionary;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceCopyValue(param1: IOSurface.IOSurfaceRef, param2: CoreFoundation.CFString): AnyObject;
/**
 * @paramLabel _
 */
export function IOSurfaceCreate(param1: CoreFoundation.CFDictionary): IOSurface.IOSurfaceRef;
/**
 * @paramLabel _
 */
export function IOSurfaceCreateMachPort(param1: IOSurface.IOSurfaceRef): Swift.UInt32;
/**
 * @paramLabel _
 */
export function IOSurfaceDecrementUseCount(param1: IOSurface.IOSurfaceRef): void;
/**
 * @paramLabel _
 */
export function IOSurfaceGetAllocSize(param1: IOSurface.IOSurfaceRef): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceGetBaseAddress(param1: IOSurface.IOSurfaceRef): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetBaseAddressOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetBitDepthOfComponentOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int, param3: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetBitOffsetOfComponentOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int, param3: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceGetBytesPerElement(param1: IOSurface.IOSurfaceRef): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetBytesPerElementOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceGetBytesPerRow(param1: IOSurface.IOSurfaceRef): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetBytesPerRowOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceGetElementHeight(param1: IOSurface.IOSurfaceRef): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetElementHeightOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceGetElementWidth(param1: IOSurface.IOSurfaceRef): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetElementWidthOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceGetHeight(param1: IOSurface.IOSurfaceRef): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetHeightOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceGetID(param1: IOSurface.IOSurfaceRef): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetNameOfComponentOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int, param3: Swift.Int): IOSurface.IOSurfaceComponentName;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetNumberOfComponentsOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceGetPixelFormat(param1: IOSurface.IOSurfaceRef): Swift.UInt32;
/**
 * @paramLabel _
 */
export function IOSurfaceGetPlaneCount(param1: IOSurface.IOSurfaceRef): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceGetPropertyAlignment(param1: CoreFoundation.CFString): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceGetPropertyMaximum(param1: CoreFoundation.CFString): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetRangeOfComponentOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int, param3: Swift.Int): IOSurface.IOSurfaceComponentRange;
/**
 * @paramLabel _
 */
export function IOSurfaceGetSeed(param1: IOSurface.IOSurfaceRef): Swift.UInt32;
/**
 * @paramLabel _
 */
export function IOSurfaceGetSubsampling(param1: IOSurface.IOSurfaceRef): IOSurface.IOSurfaceSubsampling;
export function IOSurfaceGetTypeID(): Swift.UInt;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetTypeOfComponentOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int, param3: Swift.Int): IOSurface.IOSurfaceComponentType;
/**
 * @paramLabel _
 */
export function IOSurfaceGetUseCount(param1: IOSurface.IOSurfaceRef): Swift.Int32;
/**
 * @paramLabel _
 */
export function IOSurfaceGetWidth(param1: IOSurface.IOSurfaceRef): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceGetWidthOfPlane(param1: IOSurface.IOSurfaceRef, param2: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 */
export function IOSurfaceIncrementUseCount(param1: IOSurface.IOSurfaceRef): void;
/**
 * @paramLabel _
 */
export function IOSurfaceIsInUse(param1: IOSurface.IOSurfaceRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceLock(param1: IOSurface.IOSurfaceRef, param2: IOSurface.IOSurfaceLockOptions, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 */
export function IOSurfaceLookup(param1: Swift.UInt32): IOSurface.IOSurfaceRef;
/**
 * @paramLabel _
 */
export function IOSurfaceLookupFromMachPort(param1: Swift.UInt32): IOSurface.IOSurfaceRef;
/**
 * @paramLabel _
 */
export function IOSurfaceRemoveAllValues(param1: IOSurface.IOSurfaceRef): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceRemoveValue(param1: IOSurface.IOSurfaceRef, param2: CoreFoundation.CFString): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceSetPurgeable(param1: IOSurface.IOSurfaceRef, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceSetValue(param1: IOSurface.IOSurfaceRef, param2: CoreFoundation.CFString, param3: AnyObject): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceSetValues(param1: IOSurface.IOSurfaceRef, param2: CoreFoundation.CFDictionary): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function IOSurfaceUnlock(param1: IOSurface.IOSurfaceRef, param2: IOSurface.IOSurfaceLockOptions, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
export var kIOSurfaceAllocSize: CoreFoundation.CFString
export var kIOSurfaceBytesPerElement: CoreFoundation.CFString
export var kIOSurfaceBytesPerRow: CoreFoundation.CFString
export var kIOSurfaceCacheMode: CoreFoundation.CFString
export var kIOSurfaceColorSpace: CoreFoundation.CFString
export var kIOSurfaceCopybackCache: Swift.Int
export var kIOSurfaceCopybackInnerCache: Swift.Int
export var kIOSurfaceDefaultCache: Swift.Int
export var kIOSurfaceElementHeight: CoreFoundation.CFString
export var kIOSurfaceElementWidth: CoreFoundation.CFString
export var kIOSurfaceHeight: CoreFoundation.CFString
export var kIOSurfaceICCProfile: CoreFoundation.CFString
export var kIOSurfaceInhibitCache: Swift.Int
export var kIOSurfaceIsGlobal: CoreFoundation.CFString
export var kIOSurfaceMapCacheShift: Swift.Int
export var kIOSurfaceMapCopybackCache: Swift.Int
export var kIOSurfaceMapCopybackInnerCache: Swift.Int
export var kIOSurfaceMapDefaultCache: Swift.Int
export var kIOSurfaceMapInhibitCache: Swift.Int
export var kIOSurfaceMapWriteCombineCache: Swift.Int
export var kIOSurfaceMapWriteThruCache: Swift.Int
export var kIOSurfaceName: CoreFoundation.CFString
export var kIOSurfaceOffset: CoreFoundation.CFString
export var kIOSurfacePixelFormat: CoreFoundation.CFString
export var kIOSurfacePixelSizeCastingAllowed: CoreFoundation.CFString
export var kIOSurfacePlaneBase: CoreFoundation.CFString
export var kIOSurfacePlaneBitsPerElement: CoreFoundation.CFString
export var kIOSurfacePlaneBytesPerElement: CoreFoundation.CFString
export var kIOSurfacePlaneBytesPerRow: CoreFoundation.CFString
export var kIOSurfacePlaneComponentBitDepths: CoreFoundation.CFString
export var kIOSurfacePlaneComponentBitOffsets: CoreFoundation.CFString
export var kIOSurfacePlaneComponentNames: CoreFoundation.CFString
export var kIOSurfacePlaneComponentRanges: CoreFoundation.CFString
export var kIOSurfacePlaneComponentTypes: CoreFoundation.CFString
export var kIOSurfacePlaneElementHeight: CoreFoundation.CFString
export var kIOSurfacePlaneElementWidth: CoreFoundation.CFString
export var kIOSurfacePlaneHeight: CoreFoundation.CFString
export var kIOSurfacePlaneInfo: CoreFoundation.CFString
export var kIOSurfacePlaneOffset: CoreFoundation.CFString
export var kIOSurfacePlaneSize: CoreFoundation.CFString
export var kIOSurfacePlaneWidth: CoreFoundation.CFString
export var kIOSurfaceSubsampling: CoreFoundation.CFString
export var kIOSurfaceWidth: CoreFoundation.CFString
export var kIOSurfaceWriteCombineCache: Swift.Int
export var kIOSurfaceWriteThruCache: Swift.Int
export var kIOSurfaceSuccess: Swift.Int32