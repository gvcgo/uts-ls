import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export interface WKScriptMessageHandlerWithReply<WKScriptMessageHandlerWithReply> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel replyHandler
     */
    userContentController<WKScriptMessageHandlerWithReply>(param1: WebKit.WKUserContentController, didReceive: WebKit.WKScriptMessage, replyHandler: (param0: [any, Swift.String])=> void): void;
    /**
     * @paramLabel _
     * @paramLabel didReceive
     */
    userContentController<WKScriptMessageHandlerWithReply>(param1: WebKit.WKUserContentController, didReceive: WebKit.WKScriptMessage): [any, Swift.String];
}