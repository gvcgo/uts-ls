import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export class WKUserContentController extends ObjectiveC.NSObject{
    userScripts: WebKit.WKUserScript[]
    /**
     * @paramLabel _
     */
    addUserScript(param1: WebKit.WKUserScript): void;
    removeAllUserScripts(): void;
    /**
     * @paramLabel _
     * @paramLabel contentWorld
     * @paramLabel name
     */
    add(param1: WebKit.WKScriptMessageHandler, contentWorld: WebKit.WKContentWorld, name: Swift.String): void;
    /**
     * @paramLabel _
     * @paramLabel contentWorld
     * @paramLabel name
     */
    addScriptMessageHandler(param1: WebKit.WKScriptMessageHandlerWithReply, contentWorld: WebKit.WKContentWorld, name: Swift.String): void;
    /**
     * @paramLabel _
     * @paramLabel name
     */
    add(param1: WebKit.WKScriptMessageHandler, name: Swift.String): void;
    /**
     * @paramLabel forName
     * @paramLabel contentWorld
     */
    removeScriptMessageHandler(forName: Swift.String, contentWorld: WebKit.WKContentWorld): void;
    /**
     * @paramLabel forName
     */
    removeScriptMessageHandler(forName: Swift.String): void;
    /**
     * @paramLabel from
     */
    removeAllScriptMessageHandlers(from: WebKit.WKContentWorld): void;
    removeAllScriptMessageHandlers(): void;
    /**
     * @paramLabel _
     */
    add(param1: WebKit.WKContentRuleList): void;
    /**
     * @paramLabel _
     */
    remove(param1: WebKit.WKContentRuleList): void;
    removeAllContentRuleLists(): void;
    constructor();
}