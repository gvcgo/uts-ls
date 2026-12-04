import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The 
 protocol defines methods that a delegate of a 
 object can optionally implement to intervene when web content is loaded.
 */
export interface UIWebViewDelegate<UIWebViewDelegate> extends NSObjectProtocol{
    /**
     * Sent if a web view failed to load a frame.
     * @paramLabel _
     * @paramLabel shouldStartLoadWith
     * @paramLabel navigationType
     */
    webView<UIWebViewDelegate>(param1: UIKit.UIWebView, shouldStartLoadWith: Foundation.URLRequest, navigationType: UIKit.UIWebView.NavigationType): Swift.Bool;
    /**
     * Sent after a web view starts loading a frame.
     * @paramLabel _
     */
    webViewDidStartLoad<UIWebViewDelegate>(param1: UIKit.UIWebView): void;
    /**
     * Sent after a web view finishes loading a frame.
     * @paramLabel _
     */
    webViewDidFinishLoad<UIWebViewDelegate>(param1: UIKit.UIWebView): void;
    /**
     * Sent if a web view failed to load a frame.
     * @paramLabel _
     * @paramLabel didFailLoadWithError
     */
    webView<UIWebViewDelegate>(param1: UIKit.UIWebView, didFailLoadWithError: Error): void;
}