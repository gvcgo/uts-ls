import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';
import * as UIKit from 'UIKit';

export class UIHostingController<Content> extends UIKit.UIViewController{
    keyCommands: UIKit.UIKeyCommand[]
    /**
     * @paramLabel rootView
     */
    constructor<Content>(rootView: Content);
    /**
     * @paramLabel coder
     * @paramLabel rootView
     */
    constructor<Content>(coder: Foundation.NSCoder, rootView: Content);
    /**
     * @paramLabel coder
     */
    constructor<Content>(coder: Foundation.NSCoder);
    loadView<Content>(): void;
    /**
     * @paramLabel _
     */
    viewWillAppear<Content>(param1: Swift.Bool): void;
    /**
     * @paramLabel _
     */
    viewDidAppear<Content>(param1: Swift.Bool): void;
    /**
     * @paramLabel _
     */
    viewWillDisappear<Content>(param1: Swift.Bool): void;
    /**
     * @paramLabel _
     */
    viewDidDisappear<Content>(param1: Swift.Bool): void;
    viewWillLayoutSubviews<Content>(): void;
    isModalInPresentation: Swift.Bool
    rootView: Content
    sizingOptions: SwiftUI.UIHostingControllerSizingOptions
    /**
     * @paramLabel in
     */
    sizeThatFits<Content>(_in: CoreFoundation.CGSize): CoreFoundation.CGSize;
    /**
     * @paramLabel forChildContentContainer
     */
    preferredContentSizeDidChange<Content>(forChildContentContainer: UIKit.UIContentContainer): void;
    preferredStatusBarStyle: UIKit.UIStatusBarStyle
    prefersStatusBarHidden: Swift.Bool
    preferredStatusBarUpdateAnimation: UIKit.UIStatusBarAnimation
    childForStatusBarStyle: UIKit.UIViewController
    childForStatusBarHidden: UIKit.UIViewController
    /**
     * @paramLabel to
     * @paramLabel with
     */
    viewWillTransition<Content>(to: CoreFoundation.CGSize, _with: UIKit.UIViewControllerTransitionCoordinator): void;
    /**
     * @paramLabel toParent
     */
    willMove<Content>(toParent: UIKit.UIViewController): void;
    /**
     * @paramLabel toParent
     */
    didMove<Content>(toParent: UIKit.UIViewController): void;
    preferredScreenEdgesDeferringSystemGestures: UIKit.UIRectEdge
    childForScreenEdgesDeferringSystemGestures: UIKit.UIViewController
    prefersHomeIndicatorAutoHidden: Swift.Bool
    childForHomeIndicatorAutoHidden: UIKit.UIViewController
    /**
     * @paramLabel forAction
     * @paramLabel withSender
     */
    target<Content>(forAction: ObjectiveC.Selector, withSender: any): any;
}