export * from "./PaginationBreakingMode"
export * from "./PaginationMode"
export * from "./NavigationType"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A view that embeds web content in your app.
 */
export class UIWebView extends UIKit.UIView{
    /**
     * The receiver’s delegate.
     */
    delegate: UIKit.UIWebViewDelegate
    /**
     * The scroll view associated with the web view.
     */
    scrollView: UIKit.UIScrollView
    /**
     * Connects to a given URL by initiating an asynchronous client request.
     * @paramLabel _
     */
    loadRequest(param1: Foundation.URLRequest): void;
    /**
     * Sets the main page content and base URL.
     * @paramLabel _
     * @paramLabel baseURL
     */
    loadHTMLString(param1: Swift.String, baseURL: Foundation.URL): void;
    /**
     * Sets the main page contents, MIME type, content encoding, and base URL.
     * @paramLabel _
     * @paramLabel mimeType
     * @paramLabel textEncodingName
     * @paramLabel baseURL
     */
    load(param1: Foundation.Data, mimeType: Swift.String, textEncodingName: Swift.String, baseURL: Foundation.URL): void;
    /**
     * The URL request identifying the location of the content to load.
     */
    request: Foundation.URLRequest
    /**
     * Reloads the current page.
     */
    reload(): void;
    /**
     * Stops the loading of any web content managed by the receiver.
     */
    stopLoading(): void;
    /**
     * Loads the previous location in the back-forward list.
     */
    goBack(): void;
    /**
     * Loads the next location in the back-forward list.
     */
    goForward(): void;
    /**
     * A Boolean value indicating whether the receiver can move backward.
     */
    canGoBack: Swift.Bool
    /**
     * A Boolean value indicating whether the receiver can move forward.
     */
    canGoForward: Swift.Bool
    /**
     * A Boolean value indicating whether the receiver is done loading content.
     */
    isLoading: Swift.Bool
    /**
     * Returns the result of running a JavaScript script. Although this method is not deprecated, best practice is to use the 
 method of the 
 class instead.
     * @paramLabel from
     */
    stringByEvaluatingJavaScript(from: Swift.String): Swift.String;
    /**
     * A Boolean value determining whether the webpage scales to fit the view and the user can change the scale.
     */
    scalesPageToFit: Swift.Bool
    /**
     * The types of data converted to clickable URLs in the web view’s content.
     */
    dataDetectorTypes: UIKit.UIDataDetectorTypes
    /**
     * A Boolean value that determines whether HTML5 videos play inline or use the native full-screen controller.
     */
    allowsInlineMediaPlayback: Swift.Bool
    /**
     * A Boolean value that determines whether HTML5 videos can play automatically or require the user to start playing them.
     */
    mediaPlaybackRequiresUserAction: Swift.Bool
    /**
     * A Boolean value that determines whether Air Play is allowed from this view.
     */
    mediaPlaybackAllowsAirPlay: Swift.Bool
    /**
     * A Boolean value indicating whether the web view suppresses content rendering until it is fully loaded into memory.
     */
    suppressesIncrementalRendering: Swift.Bool
    /**
     * A Boolean value indicating whether web content can programmatically display the keyboard.
     */
    keyboardDisplayRequiresUserAction: Swift.Bool
    /**
     * The layout of content in the web view.
     */
    paginationMode: UIKit.UIWebView.PaginationMode
    /**
     * The manner in which column- or page-breaking occurs.
     */
    paginationBreakingMode: UIKit.UIWebView.PaginationBreakingMode
    /**
     * The size of each page, in points, in the direction that the pages flow.
     */
    pageLength: CoreGraphics.CGFloat
    /**
     * The size of the gap, in points, between pages.
     */
    gapBetweenPages: CoreGraphics.CGFloat
    /**
     * The number of pages produced by the layout of the web view.
     */
    pageCount: Swift.Int
    /**
     * A Boolean value that determines whether Picture in Picture playback is allowed from this view.
     */
    allowsPictureInPictureMediaPlayback: Swift.Bool
    /**
     * A Boolean value that determines whether pressing on a link displays a preview of the destination for the link.
     */
    allowsLinkPreview: Swift.Bool
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}