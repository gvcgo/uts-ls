import * as Swift from 'Swift';
import * as JavaScriptCore from 'JavaScriptCore';

export class JSStaticValue{
    constructor();
    /**
     * @paramLabel name
     * @paramLabel getProperty
     * @paramLabel setProperty
     * @paramLabel attributes
     */
    constructor(name: Swift.UnsafePointer<Swift.UnsafePointer>, getProperty: JavaScriptCore.JSObjectGetPropertyCallback, setProperty: JavaScriptCore.JSObjectSetPropertyCallback, attributes: Swift.UInt32);
}