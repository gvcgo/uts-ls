import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export class WKWebViewConfiguration extends ObjectiveC.NSObject{
    processPool: WebKit.WKProcessPool
    preferences: WebKit.WKPreferences
    userContentController: WebKit.WKUserContentController
    websiteDataStore: WebKit.WKWebsiteDataStore
    suppressesIncrementalRendering: Swift.Bool
    applicationNameForUserAgent: Swift.String
    allowsAirPlayForMediaPlayback: Swift.Bool
    upgradeKnownHostsToHTTPS: Swift.Bool
    mediaTypesRequiringUserActionForPlayback: WebKit.WKAudiovisualMediaTypes
    defaultWebpagePreferences: WebKit.WKWebpagePreferences
    limitsNavigationsToAppBoundDomains: Swift.Bool
    allowsInlineMediaPlayback: Swift.Bool
    selectionGranularity: WebKit.WKSelectionGranularity
    allowsPictureInPictureMediaPlayback: Swift.Bool
    dataDetectorTypes: WebKit.WKDataDetectorTypes
    ignoresViewportScaleLimits: Swift.Bool
    /**
     * @paramLabel _
     * @paramLabel forURLScheme
     */
    setURLSchemeHandler(param1: WebKit.WKURLSchemeHandler, forURLScheme: Swift.String): void;
    /**
     * @paramLabel forURLScheme
     */
    urlSchemeHandler(forURLScheme: Swift.String): WebKit.WKURLSchemeHandler;
    constructor();
    mediaPlaybackRequiresUserAction: Swift.Bool
    mediaPlaybackAllowsAirPlay: Swift.Bool
    requiresUserActionForMediaPlayback: Swift.Bool
}