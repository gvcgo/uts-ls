export * from "./PrewarmingToken"
export * from "./DismissButtonStyle"
export * from "./DataStore"
export * from "./Configuration"
export * from "./ActivityButton"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SafariServices from 'SafariServices';

/**
 * An object that provides a visible standard interface for browsing the web.
 */
export class SFSafariViewController extends UIKit.UIViewController{
    /**
     * Initializes a Safari view controller that will load the specified URL, entering Reader mode if Reader mode is requested and available.
     * @paramLabel url
     * @paramLabel configuration
     */
    constructor(url: Foundation.URL, configuration: SafariServices.SFSafariViewController.Configuration);
    /**
     * Initializes a Safari view controller that will load the specified URL, entering Reader mode if Reader mode is requested and available.
     * @paramLabel url
     * @paramLabel entersReaderIfAvailable
     */
    constructor(url: Foundation.URL, entersReaderIfAvailable: Swift.Bool);
    /**
     * Initializes a Safari view controller that will load the specified URL, entering Reader mode if Reader mode is requested and available.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * An object that provides behavior for the Safari view controller's Done and Action buttons.
     */
    delegate: SafariServices.SFSafariViewControllerDelegate
    /**
     * A copy of the Safari view controller’s initialized configuration.
     */
    configuration: SafariServices.SFSafariViewController.Configuration
    /**
     * The color to tint the background of the navigation bar and the toolbar.
     */
    preferredBarTintColor: UIKit.UIColor
    /**
     * The color to tint the control buttons on the navigation bar and the toolbar.
     */
    preferredControlTintColor: UIKit.UIColor
    dismissButtonStyle: SafariServices.SFSafariViewController.DismissButtonStyle
    /**
     * @paramLabel to
     */
    static prewarmConnections(to: Foundation.URL[]): SafariServices.SFSafariViewController.PrewarmingToken;
}