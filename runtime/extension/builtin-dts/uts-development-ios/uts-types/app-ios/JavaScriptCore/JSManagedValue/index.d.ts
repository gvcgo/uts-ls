import * as ObjectiveC from 'ObjectiveC';
import * as JavaScriptCore from 'JavaScriptCore';

export class JSManagedValue extends ObjectiveC.NSObject{
    /**
     * @paramLabel value
     * @paramLabel andOwner
     */
    constructor(value: JavaScriptCore.JSValue, andOwner: Any);
    /**
     * @paramLabel value
     */
    constructor(value: JavaScriptCore.JSValue);
    value: JavaScriptCore.JSValue
    constructor();
}