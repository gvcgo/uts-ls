export * from "./Code"

import * as Swift from 'Swift';
import * as WebKit from 'WebKit';
import * as Foundation from 'Foundation';

export class WKError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static unknown: WebKit.WKError.Code
    static webContentProcessTerminated: WebKit.WKError.Code
    static webViewInvalidated: WebKit.WKError.Code
    static javaScriptExceptionOccurred: WebKit.WKError.Code
    static javaScriptResultTypeIsUnsupported: WebKit.WKError.Code
    static contentRuleListStoreCompileFailed: WebKit.WKError.Code
    static contentRuleListStoreLookUpFailed: WebKit.WKError.Code
    static contentRuleListStoreRemoveFailed: WebKit.WKError.Code
    static contentRuleListStoreVersionMismatch: WebKit.WKError.Code
    static attributedStringContentFailedToLoad: WebKit.WKError.Code
    static attributedStringContentLoadTimedOut: WebKit.WKError.Code
    static javaScriptInvalidFrameTarget: WebKit.WKError.Code
    static navigationAppBoundDomain: WebKit.WKError.Code
    static javaScriptAppBoundDomain: WebKit.WKError.Code
    static duplicateCredential: WebKit.WKError.Code
    static malformedCredential: WebKit.WKError.Code
    static credentialNotFound: WebKit.WKError.Code
}