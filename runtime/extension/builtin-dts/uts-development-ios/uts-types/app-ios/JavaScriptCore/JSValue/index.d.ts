import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as JavaScriptCore from 'JavaScriptCore';

export class JSValue extends ObjectiveC.NSObject{
    context: JavaScriptCore.JSContext
    /**
     * @paramLabel object
     * @paramLabel in
     */
    constructor(object: Any, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel bool
     * @paramLabel in
     */
    constructor(bool: Swift.Bool, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel double
     * @paramLabel in
     */
    constructor(double: Swift.Double, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel int32
     * @paramLabel in
     */
    constructor(int32: Swift.Int32, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel uInt32
     * @paramLabel in
     */
    constructor(uInt32: Swift.UInt32, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel newObjectIn
     */
    constructor(newObjectIn: JavaScriptCore.JSContext);
    /**
     * @paramLabel newArrayIn
     */
    constructor(newArrayIn: JavaScriptCore.JSContext);
    /**
     * @paramLabel newRegularExpressionFromPattern
     * @paramLabel flags
     * @paramLabel in
     */
    constructor(newRegularExpressionFromPattern: Swift.String, flags: Swift.String, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel newErrorFromMessage
     * @paramLabel in
     */
    constructor(newErrorFromMessage: Swift.String, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel newPromiseIn
     * @paramLabel fromExecutor
     */
    constructor(newPromiseIn: JavaScriptCore.JSContext, fromExecutor: );
    /**
     * @paramLabel newPromiseResolvedWithResult
     * @paramLabel in
     */
    constructor(newPromiseResolvedWithResult: Any, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel newPromiseRejectedWithReason
     * @paramLabel in
     */
    constructor(newPromiseRejectedWithReason: Any, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel newSymbolFromDescription
     * @paramLabel in
     */
    constructor(newSymbolFromDescription: Swift.String, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel nullIn
     */
    constructor(nullIn: JavaScriptCore.JSContext);
    /**
     * @paramLabel undefinedIn
     */
    constructor(undefinedIn: JavaScriptCore.JSContext);
    toObject(): Any;
    /**
     * @paramLabel _
     */
    toObjectOf(param1: Swift.AnyClass): Any;
    toBool(): Swift.Bool;
    toDouble(): Swift.Double;
    toInt32(): Swift.Int32;
    toUInt32(): Swift.UInt32;
    toNumber(): Foundation.NSNumber;
    toString(): Swift.String;
    toDate(): Foundation.Date;
    toArray(): ;
    toDictionary(): ;
    isUndefined: Swift.Bool
    isNull: Swift.Bool
    isBoolean: Swift.Bool
    isNumber: Swift.Bool
    isString: Swift.Bool
    isObject: Swift.Bool
    isArray: Swift.Bool
    isDate: Swift.Bool
    isSymbol: Swift.Bool
    /**
     * @paramLabel to
     */
    isEqual(to: Any): Swift.Bool;
    /**
     * @paramLabel to
     */
    isEqualWithTypeCoercion(to: Any): Swift.Bool;
    /**
     * @paramLabel of
     */
    isInstance(of: Any): Swift.Bool;
    /**
     * @paramLabel withArguments
     */
    call(withArguments: ): JavaScriptCore.JSValue;
    /**
     * @paramLabel withArguments
     */
    construct(withArguments: ): JavaScriptCore.JSValue;
    /**
     * @paramLabel _
     * @paramLabel withArguments
     */
    invokeMethod(param1: Swift.String, withArguments: ): JavaScriptCore.JSValue;
    constructor();
    /**
     * @paramLabel point
     * @paramLabel in
     */
    constructor(point: CoreFoundation.CGPoint, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel range
     * @paramLabel in
     */
    constructor(range: Foundation._NSRange, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel rect
     * @paramLabel in
     */
    constructor(rect: CoreFoundation.CGRect, _in: JavaScriptCore.JSContext);
    /**
     * @paramLabel size
     * @paramLabel in
     */
    constructor(size: CoreFoundation.CGSize, _in: JavaScriptCore.JSContext);
    toPoint(): CoreFoundation.CGPoint;
    toRange(): Foundation._NSRange;
    toRect(): CoreFoundation.CGRect;
    toSize(): CoreFoundation.CGSize;
    /**
     * @paramLabel _
     */
    forProperty(param1: Swift.String): JavaScriptCore.JSValue;
    /**
     * @paramLabel _
     * @paramLabel forProperty
     */
    setValue(param1: Any, forProperty: Swift.String): void;
    /**
     * @paramLabel _
     */
    deleteProperty(param1: Swift.String): Swift.Bool;
    /**
     * @paramLabel _
     */
    hasProperty(param1: Swift.String): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel descriptor
     */
    defineProperty(param1: Swift.String, descriptor: Any): void;
    /**
     * @paramLabel _
     */
    atIndex(param1: Swift.Int): JavaScriptCore.JSValue;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setValue(param1: Any, at: Swift.Int): void;
    /**
     * @paramLabel _
     */
    objectForKeyedSubscript(param1: Any): JavaScriptCore.JSValue;
    /**
     * @paramLabel _
     */
    objectAtIndexedSubscript(param1: Swift.Int): JavaScriptCore.JSValue;
    /**
     * @paramLabel _
     * @paramLabel forKeyedSubscript
     */
    setObject(param1: Any, forKeyedSubscript: Any): void;
    /**
     * @paramLabel _
     * @paramLabel atIndexedSubscript
     */
    setObject(param1: Any, atIndexedSubscript: Swift.Int): void;
    /**
     * @paramLabel jsValueRef
     * @paramLabel in
     */
    constructor(jsValueRef: JavaScriptCore.JSValueRef, _in: JavaScriptCore.JSContext);
    jsValueRef: JavaScriptCore.JSValueRef
}