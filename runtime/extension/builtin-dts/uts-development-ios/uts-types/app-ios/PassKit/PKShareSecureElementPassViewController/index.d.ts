import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

export class PKShareSecureElementPassViewController extends UIKit.UIViewController{
    /**
     * @paramLabel secureElementPass
     * @paramLabel delegate
     */
    constructor(secureElementPass: PassKit.PKSecureElementPass, delegate: PassKit.PKShareSecureElementPassViewControllerDelegate);
    delegate: PassKit.PKShareSecureElementPassViewControllerDelegate
    promptToShareURL: Swift.Bool
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}