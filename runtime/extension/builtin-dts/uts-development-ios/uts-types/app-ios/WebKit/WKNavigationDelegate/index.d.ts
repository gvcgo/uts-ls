import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as WebKit from 'WebKit';

export interface WKNavigationDelegate<WKNavigationDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel decidePolicyFor
     * @paramLabel decisionHandler
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, decidePolicyFor: WebKit.WKNavigationAction, decisionHandler: (param0: (WebKit.WKNavigationActionPolicy))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel decidePolicyFor
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, decidePolicyFor: WebKit.WKNavigationAction): WebKit.WKNavigationActionPolicy;
    /**
     * @paramLabel _
     * @paramLabel decidePolicyFor
     * @paramLabel preferences
     * @paramLabel decisionHandler
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, decidePolicyFor: WebKit.WKNavigationAction, preferences: WebKit.WKWebpagePreferences, decisionHandler: (param0: [WebKit.WKNavigationActionPolicy, WebKit.WKWebpagePreferences])=> void): void;
    /**
     * @paramLabel _
     * @paramLabel decidePolicyFor
     * @paramLabel preferences
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, decidePolicyFor: WebKit.WKNavigationAction, preferences: WebKit.WKWebpagePreferences): [WebKit.WKNavigationActionPolicy, WebKit.WKWebpagePreferences];
    /**
     * @paramLabel _
     * @paramLabel decidePolicyFor
     * @paramLabel decisionHandler
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, decidePolicyFor: WebKit.WKNavigationResponse, decisionHandler: (param0: (WebKit.WKNavigationResponsePolicy))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel decidePolicyFor
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, decidePolicyFor: WebKit.WKNavigationResponse): WebKit.WKNavigationResponsePolicy;
    /**
     * @paramLabel _
     * @paramLabel didStartProvisionalNavigation
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, didStartProvisionalNavigation: WebKit.WKNavigation): void;
    /**
     * @paramLabel _
     * @paramLabel didReceiveServerRedirectForProvisionalNavigation
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, didReceiveServerRedirectForProvisionalNavigation: WebKit.WKNavigation): void;
    /**
     * @paramLabel _
     * @paramLabel didFailProvisionalNavigation
     * @paramLabel withError
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, didFailProvisionalNavigation: WebKit.WKNavigation, withError: Error): void;
    /**
     * @paramLabel _
     * @paramLabel didCommit
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, didCommit: WebKit.WKNavigation): void;
    /**
     * @paramLabel _
     * @paramLabel didFinish
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, didFinish: WebKit.WKNavigation): void;
    /**
     * @paramLabel _
     * @paramLabel didFail
     * @paramLabel withError
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, didFail: WebKit.WKNavigation, withError: Error): void;
    /**
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel completionHandler
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, didReceive: Foundation.URLAuthenticationChallenge, completionHandler: (param0: [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential])=> void): void;
    /**
     * @paramLabel _
     * @paramLabel respondTo
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, respondTo: Foundation.URLAuthenticationChallenge): [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential];
    /**
     * @paramLabel _
     */
    webViewWebContentProcessDidTerminate<WKNavigationDelegate>(param1: WebKit.WKWebView): void;
    /**
     * @paramLabel _
     * @paramLabel authenticationChallenge
     * @paramLabel shouldAllowDeprecatedTLS
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, authenticationChallenge: Foundation.URLAuthenticationChallenge, shouldAllowDeprecatedTLS: (param0: (Swift.Bool))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel shouldAllowDeprecatedTLSFor
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, shouldAllowDeprecatedTLSFor: Foundation.URLAuthenticationChallenge): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel navigationAction
     * @paramLabel didBecome
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, navigationAction: WebKit.WKNavigationAction, didBecome: WebKit.WKDownload): void;
    /**
     * @paramLabel _
     * @paramLabel navigationResponse
     * @paramLabel didBecome
     */
    webView<WKNavigationDelegate>(param1: WebKit.WKWebView, navigationResponse: WebKit.WKNavigationResponse, didBecome: WebKit.WKDownload): void;
}