import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ReplayKit from 'ReplayKit';

/**
 * An object that displays a user interface where users preview and edit a screen recording that you create with ReplayKit.
 */
export class RPPreviewViewController extends UIKit.UIViewController{
    /**
     * The preview view controller’s delegate.
     */
    previewControllerDelegate: ReplayKit.RPPreviewViewControllerDelegate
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