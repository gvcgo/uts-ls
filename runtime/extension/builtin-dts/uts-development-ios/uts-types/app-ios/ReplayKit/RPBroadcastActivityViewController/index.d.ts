import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ReplayKit from 'ReplayKit';

/**
 * A view controller that displays a user interface where users choose a broadcast service.
 */
export class RPBroadcastActivityViewController extends UIKit.UIViewController{
    /**
     * Loads a broadcast activity view controller with a preferred extension.
     * @paramLabel handler
     */
    static load(handler: (param0: [ReplayKit.RPBroadcastActivityViewController, Error])=> void): void;
    /**
     * Loads a broadcast activity view controller with a preferred extension.
     * @paramLabel withPreferredExtension
     * @paramLabel handler
     */
    static load(withPreferredExtension: Swift.String, handler: (param0: [ReplayKit.RPBroadcastActivityViewController, Error])=> void): void;
    /**
     * The delegate for the broadcast activity view controller.
     */
    delegate: ReplayKit.RPBroadcastActivityViewControllerDelegate
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}