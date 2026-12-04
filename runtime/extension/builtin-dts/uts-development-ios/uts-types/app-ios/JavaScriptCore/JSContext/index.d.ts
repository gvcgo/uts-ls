import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as JavaScriptCore from 'JavaScriptCore';

export class JSContext extends ObjectiveC.NSObject{
    constructor();
    /**
     * @paramLabel virtualMachine
     */
    constructor(virtualMachine: JavaScriptCore.JSVirtualMachine);
    /**
     * @paramLabel _
     */
    evaluateScript(param1: Swift.String): JavaScriptCore.JSValue;
    /**
     * @paramLabel _
     * @paramLabel withSourceURL
     */
    evaluateScript(param1: Swift.String, withSourceURL: Foundation.URL): JavaScriptCore.JSValue;
    static current(): JavaScriptCore.JSContext;
    static currentCallee(): JavaScriptCore.JSValue;
    static currentThis(): JavaScriptCore.JSValue;
    static currentArguments(): ;
    globalObject: JavaScriptCore.JSValue
    exception: JavaScriptCore.JSValue
    exceptionHandler: 
    virtualMachine: JavaScriptCore.JSVirtualMachine
    name: Swift.String
    /**
     * @paramLabel _
     */
    objectForKeyedSubscript(param1: Any): JavaScriptCore.JSValue;
    /**
     * @paramLabel _
     * @paramLabel forKeyedSubscript
     */
    setObject(param1: Any, forKeyedSubscript: ): void;
    /**
     * @paramLabel jsGlobalContextRef
     */
    constructor(jsGlobalContextRef: JavaScriptCore.JSGlobalContextRef);
    jsGlobalContextRef: JavaScriptCore.JSGlobalContextRef
}