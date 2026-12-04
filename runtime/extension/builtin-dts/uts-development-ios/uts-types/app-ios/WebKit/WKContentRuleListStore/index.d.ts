import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as WebKit from 'WebKit';

export class WKContentRuleListStore extends ObjectiveC.NSObject{
    static default(): Self;
    /**
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * @paramLabel forIdentifier
     * @paramLabel encodedContentRuleList
     * @paramLabel completionHandler
     */
    compileContentRuleList(forIdentifier: Swift.String, encodedContentRuleList: Swift.String, completionHandler: ): void;
    /**
     * @paramLabel forIdentifier
     * @paramLabel encodedContentRuleList
     */
    compileContentRuleList(forIdentifier: Swift.String, encodedContentRuleList: Swift.String): WebKit.WKContentRuleList;
    /**
     * @paramLabel forIdentifier
     * @paramLabel completionHandler
     */
    lookUpContentRuleList(forIdentifier: Swift.String, completionHandler: ): void;
    /**
     * @paramLabel forIdentifier
     */
    contentRuleList(forIdentifier: Swift.String): WebKit.WKContentRuleList;
    /**
     * @paramLabel forIdentifier
     * @paramLabel completionHandler
     */
    removeContentRuleList(forIdentifier: Swift.String, completionHandler: ): void;
    /**
     * @paramLabel forIdentifier
     */
    removeContentRuleList(forIdentifier: Swift.String): void;
    /**
     * @paramLabel _
     */
    getAvailableContentRuleListIdentifiers(param1: ): void;
    availableIdentifiers(): Swift.String[];
    constructor();
}