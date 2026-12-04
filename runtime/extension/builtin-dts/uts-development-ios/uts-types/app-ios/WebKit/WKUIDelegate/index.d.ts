import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export interface WKUIDelegate<WKUIDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel createWebViewWith
     * @paramLabel for
     * @paramLabel windowFeatures
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, createWebViewWith: WebKit.WKWebViewConfiguration, _for: WebKit.WKNavigationAction, windowFeatures: WebKit.WKWindowFeatures): WebKit.WKWebView;
    /**
     * @paramLabel _
     */
    webViewDidClose<WKUIDelegate>(param1: WebKit.WKWebView): void;
    /**
     * @paramLabel _
     * @paramLabel runJavaScriptAlertPanelWithMessage
     * @paramLabel initiatedByFrame
     * @paramLabel completionHandler
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, runJavaScriptAlertPanelWithMessage: Swift.String, initiatedByFrame: WebKit.WKFrameInfo, completionHandler: (param0: void)=> void): void;
    /**
     * @paramLabel _
     * @paramLabel runJavaScriptAlertPanelWithMessage
     * @paramLabel initiatedByFrame
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, runJavaScriptAlertPanelWithMessage: Swift.String, initiatedByFrame: WebKit.WKFrameInfo): void;
    /**
     * @paramLabel _
     * @paramLabel runJavaScriptConfirmPanelWithMessage
     * @paramLabel initiatedByFrame
     * @paramLabel completionHandler
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, runJavaScriptConfirmPanelWithMessage: Swift.String, initiatedByFrame: WebKit.WKFrameInfo, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel runJavaScriptConfirmPanelWithMessage
     * @paramLabel initiatedByFrame
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, runJavaScriptConfirmPanelWithMessage: Swift.String, initiatedByFrame: WebKit.WKFrameInfo): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel runJavaScriptTextInputPanelWithPrompt
     * @paramLabel defaultText
     * @paramLabel initiatedByFrame
     * @paramLabel completionHandler
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, runJavaScriptTextInputPanelWithPrompt: Swift.String, defaultText: Swift.String, initiatedByFrame: WebKit.WKFrameInfo, completionHandler: (param0: (Swift.String))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel runJavaScriptTextInputPanelWithPrompt
     * @paramLabel defaultText
     * @paramLabel initiatedByFrame
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, runJavaScriptTextInputPanelWithPrompt: Swift.String, defaultText: Swift.String, initiatedByFrame: WebKit.WKFrameInfo): Swift.String;
    /**
     * @paramLabel _
     * @paramLabel requestMediaCapturePermissionFor
     * @paramLabel initiatedByFrame
     * @paramLabel type
     * @paramLabel decisionHandler
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, requestMediaCapturePermissionFor: WebKit.WKSecurityOrigin, initiatedByFrame: WebKit.WKFrameInfo, type: WebKit.WKMediaCaptureType, decisionHandler: (param0: (WebKit.WKPermissionDecision))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel decideMediaCapturePermissionsFor
     * @paramLabel initiatedBy
     * @paramLabel type
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, decideMediaCapturePermissionsFor: WebKit.WKSecurityOrigin, initiatedBy: WebKit.WKFrameInfo, type: WebKit.WKMediaCaptureType): WebKit.WKPermissionDecision;
    /**
     * @paramLabel _
     * @paramLabel requestDeviceOrientationAndMotionPermissionFor
     * @paramLabel initiatedByFrame
     * @paramLabel decisionHandler
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, requestDeviceOrientationAndMotionPermissionFor: WebKit.WKSecurityOrigin, initiatedByFrame: WebKit.WKFrameInfo, decisionHandler: (param0: (WebKit.WKPermissionDecision))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel shouldPreviewElement
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, shouldPreviewElement: WebKit.WKPreviewElementInfo): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel previewingViewControllerForElement
     * @paramLabel defaultActions
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, previewingViewControllerForElement: WebKit.WKPreviewElementInfo, defaultActions: WebKit.WKPreviewActionItem[]): UIKit.UIViewController;
    /**
     * @paramLabel _
     * @paramLabel commitPreviewingViewController
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, commitPreviewingViewController: UIKit.UIViewController): void;
    /**
     * @paramLabel _
     * @paramLabel contextMenuConfigurationForElement
     * @paramLabel completionHandler
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, contextMenuConfigurationForElement: WebKit.WKContextMenuElementInfo, completionHandler: (param0: (UIKit.UIContextMenuConfiguration))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel contextMenuConfigurationFor
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, contextMenuConfigurationFor: WebKit.WKContextMenuElementInfo): UIKit.UIContextMenuConfiguration;
    /**
     * @paramLabel _
     * @paramLabel contextMenuWillPresentForElement
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, contextMenuWillPresentForElement: WebKit.WKContextMenuElementInfo): void;
    /**
     * @paramLabel _
     * @paramLabel contextMenuForElement
     * @paramLabel willCommitWithAnimator
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, contextMenuForElement: WebKit.WKContextMenuElementInfo, willCommitWithAnimator: UIKit.UIContextMenuInteractionCommitAnimating): void;
    /**
     * @paramLabel _
     * @paramLabel contextMenuDidEndForElement
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, contextMenuDidEndForElement: WebKit.WKContextMenuElementInfo): void;
    /**
     * @paramLabel _
     * @paramLabel showLockdownModeFirstUseMessage
     * @paramLabel completionHandler
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, showLockdownModeFirstUseMessage: Swift.String, completionHandler: (param0: (WebKit.WKDialogResult))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel showLockdownModeFirstUseMessage
     */
    webView<WKUIDelegate>(param1: WebKit.WKWebView, showLockdownModeFirstUseMessage: Swift.String): WebKit.WKDialogResult;
}