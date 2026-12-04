export * from "./FullscreenState"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Security from 'Security';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as WebKit from 'WebKit';

export class WKWebView extends UIKit.UIView{
    configuration: WebKit.WKWebViewConfiguration
    navigationDelegate: WebKit.WKNavigationDelegate
    uiDelegate: WebKit.WKUIDelegate
    backForwardList: WebKit.WKBackForwardList
    /**
     * @paramLabel frame
     * @paramLabel configuration
     */
    constructor(frame: CoreFoundation.CGRect, configuration: WebKit.WKWebViewConfiguration);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel _
     */
    load(param1: Foundation.URLRequest): WebKit.WKNavigation;
    /**
     * @paramLabel _
     * @paramLabel allowingReadAccessTo
     */
    loadFileURL(param1: Foundation.URL, allowingReadAccessTo: Foundation.URL): WebKit.WKNavigation;
    /**
     * @paramLabel _
     * @paramLabel baseURL
     */
    loadHTMLString(param1: Swift.String, baseURL: Foundation.URL): WebKit.WKNavigation;
    /**
     * @paramLabel _
     * @paramLabel mimeType
     * @paramLabel characterEncodingName
     * @paramLabel baseURL
     */
    load(param1: Foundation.Data, mimeType: Swift.String, characterEncodingName: Swift.String, baseURL: Foundation.URL): WebKit.WKNavigation;
    /**
     * @paramLabel to
     */
    go(to: WebKit.WKBackForwardListItem): WebKit.WKNavigation;
    title: Swift.String
    url: Foundation.URL
    isLoading: Swift.Bool
    estimatedProgress: Swift.Double
    hasOnlySecureContent: Swift.Bool
    serverTrust: Security.SecTrust
    canGoBack: Swift.Bool
    canGoForward: Swift.Bool
    goBack(): WebKit.WKNavigation;
    goForward(): WebKit.WKNavigation;
    reload(): WebKit.WKNavigation;
    reloadFromOrigin(): WebKit.WKNavigation;
    stopLoading(): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    evaluateJavaScript(param1: Swift.String, completionHandler: (param0: [any, Error])=> void): void;
    /**
     * @paramLabel _
     */
    evaluateJavaScript(param1: Swift.String): any;
    /**
     * @paramLabel completionHandler
     */
    closeAllMediaPresentations(completionHandler: (param0: void)=> void): void;
    closeAllMediaPresentations(): void;
    closeAllMediaPresentations(): void;
    /**
     * @paramLabel completionHandler
     */
    pauseAllMediaPlayback(completionHandler: (param0: void)=> void): void;
    pauseAllMediaPlayback(): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setAllMediaPlaybackSuspended(param1: Swift.Bool, completionHandler: (param0: void)=> void): void;
    /**
     * @paramLabel _
     */
    setAllMediaPlaybackSuspended(param1: Swift.Bool): void;
    /**
     * @paramLabel completionHandler
     */
    requestMediaPlaybackState(completionHandler: (param0: (WebKit.WKMediaPlaybackState))=> void): void;
    requestMediaPlaybackState(): WebKit.WKMediaPlaybackState;
    cameraCaptureState: WebKit.WKMediaCaptureState
    microphoneCaptureState: WebKit.WKMediaCaptureState
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setCameraCaptureState(param1: WebKit.WKMediaCaptureState, completionHandler: (param0: void)=> void): void;
    /**
     * @paramLabel _
     */
    setCameraCaptureState(param1: WebKit.WKMediaCaptureState): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setMicrophoneCaptureState(param1: WebKit.WKMediaCaptureState, completionHandler: (param0: void)=> void): void;
    /**
     * @paramLabel _
     */
    setMicrophoneCaptureState(param1: WebKit.WKMediaCaptureState): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    takeSnapshot(_with: WebKit.WKSnapshotConfiguration, completionHandler: (param0: [UIKit.UIImage, Error])=> void): void;
    /**
     * @paramLabel configuration
     */
    takeSnapshot(configuration: WebKit.WKSnapshotConfiguration): UIKit.UIImage;
    allowsBackForwardNavigationGestures: Swift.Bool
    customUserAgent: Swift.String
    allowsLinkPreview: Swift.Bool
    scrollView: UIKit.UIScrollView
    pageZoom: CoreGraphics.CGFloat
    /**
     * @paramLabel _
     */
    static handlesURLScheme(param1: Swift.String): Swift.Bool;
    /**
     * @paramLabel using
     * @paramLabel completionHandler
     */
    startDownload(using: Foundation.URLRequest, completionHandler: (param0: (WebKit.WKDownload))=> void): void;
    /**
     * @paramLabel using
     */
    startDownload(using: Foundation.URLRequest): WebKit.WKDownload;
    /**
     * @paramLabel fromResumeData
     * @paramLabel completionHandler
     */
    resumeDownload(fromResumeData: Foundation.Data, completionHandler: (param0: (WebKit.WKDownload))=> void): void;
    /**
     * @paramLabel fromResumeData
     */
    resumeDownload(fromResumeData: Foundation.Data): WebKit.WKDownload;
    mediaType: Swift.String
    interactionState: any
    /**
     * @paramLabel _
     * @paramLabel response
     * @paramLabel responseData
     */
    loadSimulatedRequest(param1: Foundation.URLRequest, response: Foundation.URLResponse, responseData: Foundation.Data): WebKit.WKNavigation;
    /**
     * @paramLabel _
     * @paramLabel with
     * @paramLabel responseData
     */
    loadSimulatedRequest(param1: Foundation.URLRequest, _with: Foundation.URLResponse, responseData: Foundation.Data): WebKit.WKNavigation;
    /**
     * @paramLabel _
     * @paramLabel allowingReadAccessTo
     */
    loadFileRequest(param1: Foundation.URLRequest, allowingReadAccessTo: Foundation.URL): WebKit.WKNavigation;
    /**
     * @paramLabel _
     * @paramLabel responseHTML
     */
    loadSimulatedRequest(param1: Foundation.URLRequest, responseHTML: Swift.String): WebKit.WKNavigation;
    /**
     * @paramLabel _
     * @paramLabel withResponseHTML
     */
    loadSimulatedRequest(param1: Foundation.URLRequest, withResponseHTML: Swift.String): WebKit.WKNavigation;
    themeColor: UIKit.UIColor
    underPageBackgroundColor: UIKit.UIColor
    fullscreenState: WebKit.WKWebView.FullscreenState
    minimumViewportInset: UIKit.UIEdgeInsets
    maximumViewportInset: UIKit.UIEdgeInsets
    /**
     * @paramLabel _
     * @paramLabel maximumViewportInset
     */
    setMinimumViewportInset(param1: UIKit.UIEdgeInsets, maximumViewportInset: UIKit.UIEdgeInsets): void;
    isFindInteractionEnabled: Swift.Bool
    findInteraction: UIKit.UIFindInteraction
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    constructor();
    certificateChain: any[]
    /**
     * @paramLabel _
     * @paramLabel arguments
     * @paramLabel in
     * @paramLabel in
     * @paramLabel completionHandler
     */
    callAsyncJavaScript(param1: Swift.String, arguments: , _in: WebKit.WKFrameInfo, _in: WebKit.WKContentWorld, completionHandler: (param0: (Swift.Result<any, Error>))=> void): void;
    /**
     * @paramLabel configuration
     * @paramLabel completionHandler
     */
    createPDF(configuration: WebKit.WKPDFConfiguration, completionHandler: (param0: (Swift.Result<Foundation.Data, Error>))=> void): void;
    /**
     * @paramLabel completionHandler
     */
    createWebArchiveData(completionHandler: (param0: (Swift.Result<Foundation.Data, Error>))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel in
     * @paramLabel in
     * @paramLabel completionHandler
     */
    evaluateJavaScript(param1: Swift.String, _in: WebKit.WKFrameInfo, _in: WebKit.WKContentWorld, completionHandler: (param0: (Swift.Result<any, Error>))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel configuration
     * @paramLabel completionHandler
     */
    find(param1: Swift.String, configuration: WebKit.WKFindConfiguration, completionHandler: (param0: (WebKit.WKFindResult))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel arguments
     * @paramLabel in
     * @paramLabel contentWorld
     */
    callAsyncJavaScript(param1: Swift.String, arguments: , _in: WebKit.WKFrameInfo, contentWorld: WebKit.WKContentWorld): any;
    /**
     * @paramLabel configuration
     */
    pdf(configuration: WebKit.WKPDFConfiguration): Foundation.Data;
    /**
     * @paramLabel _
     * @paramLabel in
     * @paramLabel contentWorld
     */
    evaluateJavaScript(param1: Swift.String, _in: WebKit.WKFrameInfo, contentWorld: WebKit.WKContentWorld): any;
    /**
     * @paramLabel _
     * @paramLabel configuration
     */
    find(param1: Swift.String, configuration: WebKit.WKFindConfiguration): WebKit.WKFindResult;
}