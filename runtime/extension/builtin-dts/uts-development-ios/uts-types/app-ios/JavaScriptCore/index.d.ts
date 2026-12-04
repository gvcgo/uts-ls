export * from "./JSVirtualMachine"
export * from "./JSValue"
export * from "./JSTypedArrayType"
export * from "./JSType"
export * from "./JSStaticValue"
export * from "./JSStaticFunction"
export * from "./JSManagedValue"
export * from "./JSExport"
export * from "./JSContext"
export * from "./JSClassDefinition"

import * as CoreFoundation from 'CoreFoundation';
import * as JavaScriptCore from 'JavaScriptCore';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSCheckScriptSyntax(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSStringRef, param3: JavaScriptCore.JSStringRef, param4: Swift.Int32, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function JSClassCreate(param1: Swift.UnsafePointer<Swift.UnsafePointer>): JavaScriptCore.JSClassRef;
/**
 * @paramLabel _
 */
export function JSClassRelease(param1: JavaScriptCore.JSClassRef): void;
/**
 * @paramLabel _
 */
export function JSClassRetain(param1: JavaScriptCore.JSClassRef): JavaScriptCore.JSClassRef;
/**
 * @paramLabel _
 */
export function JSContextGetGlobalContext(param1: JavaScriptCore.JSContextRef): JavaScriptCore.JSGlobalContextRef;
/**
 * @paramLabel _
 */
export function JSContextGetGlobalObject(param1: JavaScriptCore.JSContextRef): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 */
export function JSContextGetGroup(param1: JavaScriptCore.JSContextRef): JavaScriptCore.JSContextGroupRef;
export function JSContextGroupCreate(): JavaScriptCore.JSContextGroupRef;
/**
 * @paramLabel _
 */
export function JSContextGroupRelease(param1: JavaScriptCore.JSContextGroupRef): void;
/**
 * @paramLabel _
 */
export function JSContextGroupRetain(param1: JavaScriptCore.JSContextGroupRef): JavaScriptCore.JSContextGroupRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSEvaluateScript(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSStringRef, param3: JavaScriptCore.JSObjectRef, param4: JavaScriptCore.JSStringRef, param5: Swift.Int32, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 */
export function JSGarbageCollect(param1: JavaScriptCore.JSContextRef): void;
/**
 * @paramLabel _
 */
export function JSGlobalContextCopyName(param1: JavaScriptCore.JSGlobalContextRef): JavaScriptCore.JSStringRef;
/**
 * @paramLabel _
 */
export function JSGlobalContextCreate(param1: JavaScriptCore.JSClassRef): JavaScriptCore.JSGlobalContextRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSGlobalContextCreateInGroup(param1: JavaScriptCore.JSContextGroupRef, param2: JavaScriptCore.JSClassRef): JavaScriptCore.JSGlobalContextRef;
/**
 * @paramLabel _
 */
export function JSGlobalContextRelease(param1: JavaScriptCore.JSGlobalContextRef): void;
/**
 * @paramLabel _
 */
export function JSGlobalContextRetain(param1: JavaScriptCore.JSGlobalContextRef): JavaScriptCore.JSGlobalContextRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSGlobalContextSetName(param1: JavaScriptCore.JSGlobalContextRef, param2: JavaScriptCore.JSStringRef): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectCallAsConstructor(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: Swift.Int, param4: Swift.UnsafePointer<Swift.UnsafePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectCallAsFunction(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: JavaScriptCore.JSObjectRef, param4: Swift.Int, param5: Swift.UnsafePointer<Swift.UnsafePointer>, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectCopyPropertyNames(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef): JavaScriptCore.JSPropertyNameArrayRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectDeleteProperty(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: JavaScriptCore.JSStringRef, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectDeletePropertyForKey(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: JavaScriptCore.JSValueRef, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetArrayBufferByteLength(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetArrayBufferBytesPtr(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 */
export function JSObjectGetPrivate(param1: JavaScriptCore.JSObjectRef): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetProperty(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: JavaScriptCore.JSStringRef, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetPropertyAtIndex(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetPropertyForKey(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: JavaScriptCore.JSValueRef, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetPrototype(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetTypedArrayBuffer(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetTypedArrayByteLength(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetTypedArrayByteOffset(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetTypedArrayBytesPtr(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectGetTypedArrayLength(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectHasProperty(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: JavaScriptCore.JSStringRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectHasPropertyForKey(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: JavaScriptCore.JSValueRef, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectIsConstructor(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectIsFunction(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMake(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSClassRef, param3: Swift.UnsafeMutableRawPointer): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeArray(param1: JavaScriptCore.JSContextRef, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeArrayBufferWithBytesNoCopy(param1: JavaScriptCore.JSContextRef, param2: Swift.UnsafeMutableRawPointer, param3: Swift.Int, param4: JavaScriptCore.JSTypedArrayBytesDeallocator, param5: Swift.UnsafeMutableRawPointer, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeConstructor(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSClassRef, param3: JavaScriptCore.JSObjectCallAsConstructorCallback): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeDate(param1: JavaScriptCore.JSContextRef, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeDeferredPromise(param1: JavaScriptCore.JSContextRef, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeError(param1: JavaScriptCore.JSContextRef, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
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
export function JSObjectMakeFunction(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSStringRef, param3: Swift.UInt32, param4: Swift.UnsafePointer<Swift.UnsafePointer>, param5: JavaScriptCore.JSStringRef, param6: JavaScriptCore.JSStringRef, param7: Swift.Int32, param8: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeFunctionWithCallback(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSStringRef, param3: JavaScriptCore.JSObjectCallAsFunctionCallback): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeRegExp(param1: JavaScriptCore.JSContextRef, param2: Swift.Int, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeTypedArray(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSTypedArrayType, param3: Swift.Int, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeTypedArrayWithArrayBuffer(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSTypedArrayType, param3: JavaScriptCore.JSObjectRef, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeTypedArrayWithArrayBufferAndOffset(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSTypedArrayType, param3: JavaScriptCore.JSObjectRef, param4: Swift.Int, param5: Swift.Int, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectMakeTypedArrayWithBytesNoCopy(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSTypedArrayType, param3: Swift.UnsafeMutableRawPointer, param4: Swift.Int, param5: JavaScriptCore.JSTypedArrayBytesDeallocator, param6: Swift.UnsafeMutableRawPointer, param7: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectSetPrivate(param1: JavaScriptCore.JSObjectRef, param2: Swift.UnsafeMutableRawPointer): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectSetProperty(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: JavaScriptCore.JSStringRef, param4: JavaScriptCore.JSValueRef, param5: Swift.UInt32, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectSetPropertyAtIndex(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: Swift.UInt32, param4: JavaScriptCore.JSValueRef, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectSetPropertyForKey(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: JavaScriptCore.JSValueRef, param4: JavaScriptCore.JSValueRef, param5: Swift.UInt32, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSObjectSetPrototype(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSObjectRef, param3: JavaScriptCore.JSValueRef): void;
export var JSPropertyDescriptorConfigurableKey: Swift.String
export var JSPropertyDescriptorEnumerableKey: Swift.String
export var JSPropertyDescriptorGetKey: Swift.String
export var JSPropertyDescriptorSetKey: Swift.String
export var JSPropertyDescriptorValueKey: Swift.String
export var JSPropertyDescriptorWritableKey: Swift.String
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSPropertyNameAccumulatorAddName(param1: JavaScriptCore.JSPropertyNameAccumulatorRef, param2: JavaScriptCore.JSStringRef): void;
/**
 * @paramLabel _
 */
export function JSPropertyNameArrayGetCount(param1: JavaScriptCore.JSPropertyNameArrayRef): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSPropertyNameArrayGetNameAtIndex(param1: JavaScriptCore.JSPropertyNameArrayRef, param2: Swift.Int): JavaScriptCore.JSStringRef;
/**
 * @paramLabel _
 */
export function JSPropertyNameArrayRelease(param1: JavaScriptCore.JSPropertyNameArrayRef): void;
/**
 * @paramLabel _
 */
export function JSPropertyNameArrayRetain(param1: JavaScriptCore.JSPropertyNameArrayRef): JavaScriptCore.JSPropertyNameArrayRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSStringCopyCFString(param1: CoreFoundation.CFAllocator, param2: JavaScriptCore.JSStringRef): CoreFoundation.CFString;
/**
 * @paramLabel _
 */
export function JSStringCreateWithCFString(param1: CoreFoundation.CFString): JavaScriptCore.JSStringRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSStringCreateWithCharacters(param1: Swift.UnsafePointer<Swift.UnsafePointer>, param2: Swift.Int): JavaScriptCore.JSStringRef;
/**
 * @paramLabel _
 */
export function JSStringCreateWithUTF8CString(param1: Swift.UnsafePointer<Swift.UnsafePointer>): JavaScriptCore.JSStringRef;
/**
 * @paramLabel _
 */
export function JSStringGetCharactersPtr(param1: JavaScriptCore.JSStringRef): Swift.UnsafePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 */
export function JSStringGetLength(param1: JavaScriptCore.JSStringRef): Swift.Int;
/**
 * @paramLabel _
 */
export function JSStringGetMaximumUTF8CStringSize(param1: JavaScriptCore.JSStringRef): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSStringGetUTF8CString(param1: JavaScriptCore.JSStringRef, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.Int): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSStringIsEqual(param1: JavaScriptCore.JSStringRef, param2: JavaScriptCore.JSStringRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSStringIsEqualToUTF8CString(param1: JavaScriptCore.JSStringRef, param2: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function JSStringRelease(param1: JavaScriptCore.JSStringRef): void;
/**
 * @paramLabel _
 */
export function JSStringRetain(param1: JavaScriptCore.JSStringRef): JavaScriptCore.JSStringRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueCreateJSONString(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSStringRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueGetType(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): JavaScriptCore.JSType;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueGetTypedArrayType(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSTypedArrayType;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsArray(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsBoolean(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsDate(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsEqual(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef, param3: JavaScriptCore.JSValueRef, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsInstanceOfConstructor(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef, param3: JavaScriptCore.JSObjectRef, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsNull(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsNumber(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsObject(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsObjectOfClass(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef, param3: JavaScriptCore.JSClassRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsStrictEqual(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef, param3: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsString(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsSymbol(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueIsUndefined(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueMakeBoolean(param1: JavaScriptCore.JSContextRef, param2: Swift.Bool): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueMakeFromJSONString(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSStringRef): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 */
export function JSValueMakeNull(param1: JavaScriptCore.JSContextRef): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueMakeNumber(param1: JavaScriptCore.JSContextRef, param2: Swift.Double): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueMakeString(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSStringRef): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueMakeSymbol(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSStringRef): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 */
export function JSValueMakeUndefined(param1: JavaScriptCore.JSContextRef): JavaScriptCore.JSValueRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueProtect(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueToBoolean(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueToNumber(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueToObject(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSObjectRef;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueToStringCopy(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): JavaScriptCore.JSStringRef;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function JSValueUnprotect(param1: JavaScriptCore.JSContextRef, param2: JavaScriptCore.JSValueRef): void;
export var kJSClassAttributeNoAutomaticPrototype: Swift.Int
export var kJSClassAttributeNone: Swift.Int
export var kJSClassDefinitionEmpty: JavaScriptCore.JSClassDefinition
export var kJSPropertyAttributeDontDelete: Swift.Int
export var kJSPropertyAttributeDontEnum: Swift.Int
export var kJSPropertyAttributeNone: Swift.Int
export var kJSPropertyAttributeReadOnly: Swift.Int
export var kJSTypeBoolean: JavaScriptCore.JSType
export var kJSTypeNull: JavaScriptCore.JSType
export var kJSTypeNumber: JavaScriptCore.JSType
export var kJSTypeObject: JavaScriptCore.JSType
export var kJSTypeString: JavaScriptCore.JSType
export var kJSTypeSymbol: JavaScriptCore.JSType
export var kJSTypeUndefined: JavaScriptCore.JSType
export var kJSTypedArrayTypeArrayBuffer: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeBigInt64Array: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeBigUint64Array: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeFloat32Array: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeFloat64Array: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeInt16Array: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeInt32Array: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeInt8Array: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeNone: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeUint16Array: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeUint32Array: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeUint8Array: JavaScriptCore.JSTypedArrayType
export var kJSTypedArrayTypeUint8ClampedArray: JavaScriptCore.JSTypedArrayType
export var JSC_OBJC_API_ENABLED: Swift.Int32