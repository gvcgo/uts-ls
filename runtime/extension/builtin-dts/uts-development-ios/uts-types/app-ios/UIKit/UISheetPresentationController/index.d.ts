export * from "./Detent"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A presentation controller that manages the appearance and behavior of a sheet.
 */
export class UISheetPresentationController extends UIKit.UIPresentationController{
    /**
     * The delegate of the sheet presentation controller.
     */
    delegate: UIKit.UISheetPresentationControllerDelegate
    /**
     * The view that the sheet centers itself over.
     */
    sourceView: UIKit.UIView
    /**
     * A Boolean value that determines whether the sheet attaches to the bottom edge of the screen in a compact-height size class.
     */
    prefersEdgeAttachedInCompactHeight: Swift.Bool
    /**
     * A Boolean value that determines whether the sheet’s width matches its view controller’s preferred content size.
     */
    widthFollowsPreferredContentSizeWhenEdgeAttached: Swift.Bool
    /**
     * A Boolean value that determines whether the sheet shows a grabber at the top.
     */
    prefersGrabberVisible: Swift.Bool
    /**
     * The array of heights where a sheet can rest.
     */
    detents: UIKit.UISheetPresentationController.Detent[]
    /**
     * Notifies the sheet to re-evaluate its detent value in the next layout pass.
     */
    invalidateDetents(): void;
    /**
     * The identifier of the most recently selected detent.
     */
    selectedDetentIdentifier: UIKit.UISheetPresentationController.Detent.Identifier
    /**
     * The largest detent that doesn’t dim the view underneath the sheet.
     */
    largestUndimmedDetentIdentifier: UIKit.UISheetPresentationController.Detent.Identifier
    /**
     * A Boolean value that determines whether scrolling expands the sheet to a larger detent.
     */
    prefersScrollingExpandsWhenScrolledToEdge: Swift.Bool
    /**
     * Animates the UI changes to the sheet’s properties.
     * @paramLabel _
     */
    animateChanges(param1: (param0: void)=> void): void;
    /**
     * @paramLabel presentedViewController
     * @paramLabel presenting
     */
    constructor(presentedViewController: UIKit.UIViewController, presenting: UIKit.UIViewController);
    /**
     * The corner radius that the sheet attempts to present with.
     */
    preferredCornerRadius: CoreGraphics.CGFloat
}