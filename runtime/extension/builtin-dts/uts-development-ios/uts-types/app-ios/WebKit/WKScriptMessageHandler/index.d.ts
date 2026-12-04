import * as WebKit from 'WebKit';

export interface WKScriptMessageHandler<WKScriptMessageHandler> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel didReceive
     */
    userContentController<WKScriptMessageHandler>(param1: WebKit.WKUserContentController, didReceive: WebKit.WKScriptMessage): void;
}