import * as Swift from 'Swift';
import * as JavaScriptCore from 'JavaScriptCore';

export class JSClassDefinition{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel attributes
     * @paramLabel className
     * @paramLabel parentClass
     * @paramLabel staticValues
     * @paramLabel staticFunctions
     * @paramLabel initialize
     * @paramLabel finalize
     * @paramLabel hasProperty
     * @paramLabel getProperty
     * @paramLabel setProperty
     * @paramLabel deleteProperty
     * @paramLabel getPropertyNames
     * @paramLabel callAsFunction
     * @paramLabel callAsConstructor
     * @paramLabel hasInstance
     * @paramLabel convertToType
     */
    constructor(version: Swift.Int32, attributes: Swift.UInt32, className: Swift.UnsafePointer<Swift.UnsafePointer>, parentClass: JavaScriptCore.JSClassRef, staticValues: Swift.UnsafePointer<Swift.UnsafePointer>, staticFunctions: Swift.UnsafePointer<Swift.UnsafePointer>, initialize: JavaScriptCore.JSObjectInitializeCallback, finalize: JavaScriptCore.JSObjectFinalizeCallback, hasProperty: JavaScriptCore.JSObjectHasPropertyCallback, getProperty: JavaScriptCore.JSObjectGetPropertyCallback, setProperty: JavaScriptCore.JSObjectSetPropertyCallback, deleteProperty: JavaScriptCore.JSObjectDeletePropertyCallback, getPropertyNames: JavaScriptCore.JSObjectGetPropertyNamesCallback, callAsFunction: JavaScriptCore.JSObjectCallAsFunctionCallback, callAsConstructor: JavaScriptCore.JSObjectCallAsConstructorCallback, hasInstance: JavaScriptCore.JSObjectHasInstanceCallback, convertToType: JavaScriptCore.JSObjectConvertToTypeCallback);
}