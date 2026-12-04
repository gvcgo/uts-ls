import * as ObjectiveC from 'ObjectiveC';
import * as WebKit from 'WebKit';
import * as Swift from 'Swift';

export class WKUserScript extends ObjectiveC.NSObject{
    source: Swift.String
    injectionTime: WebKit.WKUserScriptInjectionTime
    isForMainFrameOnly: Swift.Bool
    /**
     * @paramLabel source
     * @paramLabel injectionTime
     * @paramLabel forMainFrameOnly
     */
    constructor(source: Swift.String, injectionTime: WebKit.WKUserScriptInjectionTime, forMainFrameOnly: Swift.Bool);
    /**
     * @paramLabel source
     * @paramLabel injectionTime
     * @paramLabel forMainFrameOnly
     * @paramLabel in
     */
    constructor(source: Swift.String, injectionTime: WebKit.WKUserScriptInjectionTime, forMainFrameOnly: Swift.Bool, _in: WebKit.WKContentWorld);
    constructor();
}