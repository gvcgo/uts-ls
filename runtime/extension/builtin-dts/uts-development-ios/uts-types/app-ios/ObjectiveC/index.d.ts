export * from "./ObjCClassList"
export * from "./ObjCEnumerationImage"
export * from "./NSZone"
export * from "./Selector"
export * from "./ObjCBool"
export * from "./objc_super"
export * from "./objc_property_attribute_t"
export * from "./objc_object"
export * from "./objc_method_description"
export * from "./objc_AssociationPolicy"
export * from "./Protocol"
export * from "./NSObjectProtocol"
export * from "./NSObject"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

export var OBJC_CLEAR_RESIDENT_STACK: Swift.Int
export var OBJC_COLLECT_IF_NEEDED: Swift.Int
export var OBJC_EXHAUSTIVE_COLLECTION: Swift.Int
export var OBJC_FULL_COLLECTION: Swift.Int
export var OBJC_GENERATIONAL_COLLECTION: Swift.Int
export var OBJC_RATIO_COLLECTION: Swift.Int
export var OBJC_SYNC_NOT_OWNING_THREAD_ERROR: Swift.Int
export var OBJC_SYNC_SUCCESS: Swift.Int
export var OBJC_WAIT_UNTIL_DONE: Swift.Int
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin___memmove_chk(param1: Swift.UnsafeMutableRawPointer, param2: Swift.UnsafeRawPointer, param3: Swift.UInt, param4: Swift.UInt): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function __builtin_object_size(param1: Swift.UnsafeRawPointer, param2: Swift.Int32): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function _objc_realizeClassFromSwift(param1: Swift.AnyObject.Type, param2: Swift.UnsafeMutableRawPointer): Swift.AnyObject.Type;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function class_addIvar(param1: Swift.AnyObject.Type, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.Int, param4: Swift.UInt8, param5: Swift.UnsafePointer<Swift.Int8>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function class_addMethod(param1: Swift.AnyObject.Type, param2: ObjectiveC.Selector, param3: Swift.OpaquePointer, param4: Swift.UnsafePointer<Swift.Int8>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function class_addProperty(param1: Swift.AnyObject.Type, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafePointer<ObjectiveC.objc_property_attribute_t>, param4: Swift.UInt32): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_addProtocol(param1: Swift.AnyObject.Type, param2: ObjectiveC.): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_conformsToProtocol(param1: Swift.AnyObject.Type, param2: ObjectiveC.): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_copyIvarList(param1: Swift.AnyObject.Type, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UnsafeMutablePointer<Swift.OpaquePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_copyMethodList(param1: Swift.AnyObject.Type, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UnsafeMutablePointer<Swift.OpaquePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_copyPropertyList(param1: Swift.AnyObject.Type, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UnsafeMutablePointer<Swift.OpaquePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_copyProtocolList(param1: Swift.AnyObject.Type, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.AutoreleasingUnsafeMutablePointer<ObjectiveC.>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_createInstance(param1: Swift.AnyObject.Type, param2: Swift.Int): any;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_getClassMethod(param1: Swift.AnyObject.Type, param2: ObjectiveC.Selector): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_getClassVariable(param1: Swift.AnyObject.Type, param2: Swift.UnsafePointer<Swift.Int8>): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function class_getImageName(param1: Swift.AnyObject.Type): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_getInstanceMethod(param1: Swift.AnyObject.Type, param2: ObjectiveC.Selector): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function class_getInstanceSize(param1: Swift.AnyObject.Type): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_getInstanceVariable(param1: Swift.AnyObject.Type, param2: Swift.UnsafePointer<Swift.Int8>): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function class_getIvarLayout(param1: Swift.AnyObject.Type): Swift.UnsafePointer<Swift.UInt8>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_getMethodImplementation(param1: Swift.AnyObject.Type, param2: ObjectiveC.Selector): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function class_getName(param1: Swift.AnyObject.Type): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_getProperty(param1: Swift.AnyObject.Type, param2: Swift.UnsafePointer<Swift.Int8>): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function class_getSuperclass(param1: Swift.AnyObject.Type): Swift.AnyObject.Type;
/**
 * @paramLabel _
 */
export function class_getVersion(param1: Swift.AnyObject.Type): Swift.Int32;
/**
 * @paramLabel _
 */
export function class_getWeakIvarLayout(param1: Swift.AnyObject.Type): Swift.UnsafePointer<Swift.UInt8>;
/**
 * @paramLabel _
 */
export function class_isMetaClass(param1: Swift.AnyObject.Type): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function class_replaceMethod(param1: Swift.AnyObject.Type, param2: ObjectiveC.Selector, param3: Swift.OpaquePointer, param4: Swift.UnsafePointer<Swift.Int8>): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function class_replaceProperty(param1: Swift.AnyObject.Type, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafePointer<ObjectiveC.objc_property_attribute_t>, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_respondsToSelector(param1: Swift.AnyObject.Type, param2: ObjectiveC.Selector): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_setIvarLayout(param1: Swift.AnyObject.Type, param2: Swift.UnsafePointer<Swift.UInt8>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_setVersion(param1: Swift.AnyObject.Type, param2: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function class_setWeakIvarLayout(param1: Swift.AnyObject.Type, param2: Swift.UnsafePointer<Swift.UInt8>): void;
/**
 * @paramLabel _
 */
export function imp_getBlock(param1: Swift.OpaquePointer): any;
/**
 * @paramLabel _
 */
export function imp_implementationWithBlock(param1: any): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function imp_removeBlock(param1: Swift.OpaquePointer): Swift.Bool;
/**
 * @paramLabel _
 */
export function ivar_getName(param1: Swift.OpaquePointer): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function ivar_getOffset(param1: Swift.OpaquePointer): Swift.Int;
/**
 * @paramLabel _
 */
export function ivar_getTypeEncoding(param1: Swift.OpaquePointer): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function method_copyArgumentType(param1: Swift.OpaquePointer, param2: Swift.UInt32): Swift.UnsafeMutablePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function method_copyReturnType(param1: Swift.OpaquePointer): Swift.UnsafeMutablePointer<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function method_exchangeImplementations(param1: Swift.OpaquePointer, param2: Swift.OpaquePointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function method_getArgumentType(param1: Swift.OpaquePointer, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.Int8>, param4: Swift.Int): void;
/**
 * @paramLabel _
 */
export function method_getDescription(param1: Swift.OpaquePointer): Swift.UnsafeMutablePointer<ObjectiveC.objc_method_description>;
/**
 * @paramLabel _
 */
export function method_getImplementation(param1: Swift.OpaquePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function method_getName(param1: Swift.OpaquePointer): ObjectiveC.Selector;
/**
 * @paramLabel _
 */
export function method_getNumberOfArguments(param1: Swift.OpaquePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function method_getReturnType(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.Int8>, param3: Swift.Int): void;
/**
 * @paramLabel _
 */
export function method_getTypeEncoding(param1: Swift.OpaquePointer): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function method_setImplementation(param1: Swift.OpaquePointer, param2: Swift.OpaquePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function objc_addLoadImageFunc(param1: (param0: (Swift.OpaquePointer))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function objc_allocateClassPair(param1: Swift.AnyObject.Type, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.Int): Swift.AnyObject.Type;
/**
 * @paramLabel _
 */
export function objc_allocateProtocol(param1: Swift.UnsafePointer<Swift.Int8>): ObjectiveC.;
export function objc_assertRegisteredThreadWithCollector(): void;
/**
 * @paramLabel _
 */
export function objc_begin_catch(param1: Swift.UnsafeMutableRawPointer): any;
/**
 * @paramLabel _
 */
export function objc_clear_stack(param1: Swift.UInt): void;
/**
 * @paramLabel _
 */
export function objc_collect(param1: Swift.UInt): void;
export function objc_collectingEnabled(): Swift.Bool;
export function objc_collecting_enabled(): Swift.Bool;
/**
 * @paramLabel _
 */
export function objc_copyClassList(param1: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.AutoreleasingUnsafeMutablePointer<Swift.AnyObject.Type>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function objc_copyClassNamesForImage(param1: Swift.UnsafePointer<Swift.Int8>, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UnsafeMutablePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 */
export function objc_copyImageNames(param1: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UnsafeMutablePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 */
export function objc_copyProtocolList(param1: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.AutoreleasingUnsafeMutablePointer<ObjectiveC.>;
/**
 * @paramLabel _
 */
export function objc_disposeClassPair(param1: Swift.AnyObject.Type): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function objc_duplicateClass(param1: Swift.AnyObject.Type, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.Int): Swift.AnyObject.Type;
export function objc_end_catch(): void;
/**
 * @paramLabel _
 */
export function objc_enumerationMutation(param1: any): void;
export function objc_exception_rethrow(): Swift.Never;
/**
 * @paramLabel _
 */
export function objc_exception_throw(param1: any): Swift.Never;
/**
 * @paramLabel _
 */
export function objc_finalizeOnMainThread(param1: Swift.AnyClass): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function objc_getAssociatedObject(param1: any, param2: Swift.UnsafeRawPointer): any;
/**
 * @paramLabel _
 */
export function objc_getClass(param1: Swift.UnsafePointer<Swift.Int8>): Any;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function objc_getClassList(param1: Swift.AutoreleasingUnsafeMutablePointer<Swift.AnyObject.Type>, param2: Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 */
export function objc_getMetaClass(param1: Swift.UnsafePointer<Swift.Int8>): Any;
/**
 * @paramLabel _
 */
export function objc_getProtocol(param1: Swift.UnsafePointer<Swift.Int8>): ObjectiveC.;
/**
 * @paramLabel _
 */
export function objc_getRequiredClass(param1: Swift.UnsafePointer<Swift.Int8>): Swift.AnyObject.Type;
/**
 * @paramLabel _
 */
export function objc_is_finalized(param1: Swift.UnsafeMutableRawPointer): Swift.Bool;
/**
 * @paramLabel _
 */
export function objc_loadWeak(param1: Swift.AutoreleasingUnsafeMutablePointer): any;
/**
 * @paramLabel _
 */
export function objc_lookUpClass(param1: Swift.UnsafePointer<Swift.Int8>): Swift.AnyObject.Type;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function objc_memmove_collectable(param1: Swift.UnsafeMutableRawPointer, param2: Swift.UnsafeRawPointer, param3: Swift.Int): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 */
export function objc_registerClassPair(param1: Swift.AnyObject.Type): void;
/**
 * @paramLabel _
 */
export function objc_registerProtocol(param1: ObjectiveC.): void;
export function objc_registerThreadWithCollector(): void;
/**
 * @paramLabel _
 */
export function objc_removeAssociatedObjects(param1: any): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function objc_setAssociatedObject(param1: any, param2: Swift.UnsafeRawPointer, param3: any, param4: ObjectiveC.objc_AssociationPolicy): void;
/**
 * @paramLabel _
 */
export function objc_setCollectionRatio(param1: Swift.Int): void;
/**
 * @paramLabel _
 */
export function objc_setCollectionThreshold(param1: Swift.Int): void;
/**
 * @paramLabel _
 */
export function objc_setEnumerationMutationHandler(param1: (param0: (any))=> void): void;
/**
 * @paramLabel _
 */
export function objc_setExceptionMatcher(param1: (param0: [Swift.AnyObject.Type, any])=> Swift.Int32): (param0: [Swift.AnyObject.Type, any])=> Swift.Int32;
/**
 * @paramLabel _
 */
export function objc_setExceptionPreprocessor(param1: (param0: (any))=> any): (param0: (any))=> any;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function objc_setForwardHandler(param1: Swift.UnsafeMutableRawPointer, param2: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function objc_setHook_getClass(param1: (param0: [Swift.UnsafePointer<Swift.Int8>, Swift.AutoreleasingUnsafeMutablePointer])=> ObjectiveC.ObjCBool, param2: Swift.UnsafeMutablePointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function objc_setHook_getImageName(param1: (param0: [Swift.AnyObject.Type, Swift.UnsafeMutablePointer])=> ObjectiveC.ObjCBool, param2: Swift.UnsafeMutablePointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function objc_setHook_lazyClassNamer(param1: (param0: (Swift.AnyObject.Type))=> Swift.UnsafePointer<Swift.Int8>, param2: Swift.UnsafeMutablePointer): void;
/**
 * @paramLabel _
 */
export function objc_setUncaughtExceptionHandler(param1: (param0: (any))=> void): (param0: (any))=> void;
/**
 * @paramLabel _
 */
export function objc_set_collection_ratio(param1: Swift.Int): void;
/**
 * @paramLabel _
 */
export function objc_set_collection_threshold(param1: Swift.Int): void;
export function objc_startCollectorThread(): void;
export function objc_start_collector_thread(): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function objc_storeWeak(param1: Swift.AutoreleasingUnsafeMutablePointer, param2: any): any;
/**
 * @paramLabel _
 */
export function objc_sync_enter(param1: any): Swift.Int32;
/**
 * @paramLabel _
 */
export function objc_sync_exit(param1: any): Swift.Int32;
export function objc_terminate(): Swift.Never;
export function objc_unregisterThreadWithCollector(): void;
/**
 * @paramLabel _
 */
export function object_getClass(param1: any): Swift.AnyObject.Type;
/**
 * @paramLabel _
 */
export function object_getClassName(param1: any): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function object_getIndexedIvars(param1: any): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function object_getIvar(param1: any, param2: Swift.OpaquePointer): any;
/**
 * @paramLabel _
 */
export function object_isClass(param1: any): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function object_setClass(param1: any, param2: Swift.AnyObject.Type): Swift.AnyObject.Type;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function object_setIvar(param1: any, param2: Swift.OpaquePointer, param3: any): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function object_setIvarWithStrongDefault(param1: any, param2: Swift.OpaquePointer, param3: any): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function property_copyAttributeList(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UnsafeMutablePointer<ObjectiveC.objc_property_attribute_t>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function property_copyAttributeValue(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>): Swift.UnsafeMutablePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function property_getAttributes(param1: Swift.OpaquePointer): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function property_getName(param1: Swift.OpaquePointer): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_addMethodDescription(param1: ObjectiveC., param2: ObjectiveC.Selector, param3: Swift.UnsafePointer<Swift.Int8>, param4: Swift.Bool, param5: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_addProperty(param1: ObjectiveC., param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafePointer<ObjectiveC.objc_property_attribute_t>, param4: Swift.UInt32, param5: Swift.Bool, param6: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_addProtocol(param1: ObjectiveC., param2: ObjectiveC.): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_conformsToProtocol(param1: ObjectiveC., param2: ObjectiveC.): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_copyMethodDescriptionList(param1: ObjectiveC., param2: Swift.Bool, param3: Swift.Bool, param4: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UnsafeMutablePointer<ObjectiveC.objc_method_description>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_copyPropertyList(param1: ObjectiveC., param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UnsafeMutablePointer<Swift.OpaquePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_copyPropertyList2(param1: ObjectiveC., param2: Swift.UnsafeMutablePointer<Swift.UInt32>, param3: Swift.Bool, param4: Swift.Bool): Swift.UnsafeMutablePointer<Swift.OpaquePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_copyProtocolList(param1: ObjectiveC., param2: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.AutoreleasingUnsafeMutablePointer<ObjectiveC.>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_getMethodDescription(param1: ObjectiveC., param2: ObjectiveC.Selector, param3: Swift.Bool, param4: Swift.Bool): ObjectiveC.objc_method_description;
/**
 * @paramLabel _
 */
export function protocol_getName(param1: ObjectiveC.): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_getProperty(param1: ObjectiveC., param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.Bool, param4: Swift.Bool): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function protocol_isEqual(param1: ObjectiveC., param2: ObjectiveC.): Swift.Bool;
/**
 * @paramLabel _
 */
export function sel_getName(param1: ObjectiveC.Selector): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function sel_getUid(param1: Swift.UnsafePointer<Swift.Int8>): ObjectiveC.Selector;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function sel_isEqual(param1: ObjectiveC.Selector, param2: ObjectiveC.Selector): Swift.Bool;
/**
 * @paramLabel _
 */
export function sel_isMapped(param1: ObjectiveC.Selector): Swift.Bool;
/**
 * @paramLabel _
 */
export function sel_registerName(param1: Swift.UnsafePointer<Swift.Int8>): ObjectiveC.Selector;
/**
 * @paramLabel invoking
 */
export function autoreleasepool<Result>(invoking: (param0: void)=> Result): Result;
/**
 * @paramLabel fromImage
 * @paramLabel matchingNamePrefix
 * @paramLabel conformingTo
 * @paramLabel subclassing
 */
export function objc_enumerateClasses(fromImage: ObjectiveC.ObjCEnumerationImage, matchingNamePrefix: Swift.String, conformingTo: ObjectiveC., subclassing: Swift.AnyObject.Type): ObjectiveC.ObjCClassList;
export var NSIntegerMax: Swift.Int
export var NS_ENFORCE_NSOBJECT_DESIGNATED_INITIALIZER: Swift.Int32
export var OBJC_ADDLOADIMAGEFUNC_DEFINED: Swift.Int32
export var OBJC_API_VERSION: Swift.Int32
export var OBJC_BOOL_IS_BOOL: Swift.Int32
export var OBJC_GETCLASSHOOK_DEFINED: Swift.Int32
export var OBJC_NO_GC: Swift.Int32
export var OBJC_NO_GC_API: Swift.Int32
export var OBJC_OLD_DISPATCH_PROTOTYPES: Swift.Int32
export var OBJC_REALIZECLASSFROMSWIFT_DEFINED: Swift.Int32
export var OBJC_SETHOOK_LAZYCLASSNAMER_DEFINED: Swift.Int32