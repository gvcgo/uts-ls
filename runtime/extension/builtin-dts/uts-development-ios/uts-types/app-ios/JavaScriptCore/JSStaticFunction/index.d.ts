import * as Swift from 'Swift';
import * as JavaScriptCore from 'JavaScriptCore';

export class JSStaticFunction{
    constructor();
    /**
     * @paramLabel name
     * @paramLabel callAsFunction
     * @paramLabel attributes
     */
    constructor(name: Swift.UnsafePointer<Swift.UnsafePointer>, callAsFunction: JavaScriptCore.JSObjectCallAsFunctionCallback, attributes: Swift.UInt32);
}