import * as CoreFoundation from 'CoreFoundation';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that manages a view hierarchy for your UIKit app.
 */
export class UIViewController extends UIKit.UIResponder{
    /**
     * Creates a view controller with data in an unarchiver.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a view controller with data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The view that the controller manages.
     */
    view: UIKit.UIView
    /**
     * Creates the view that the controller manages.
     */
    loadView(): void;
    /**
     * Loads the view controller’s view if it’s not loaded yet.
     */
    loadViewIfNeeded(): void;
    /**
     * The view controller’s view, or 
 if the view isn’t yet loaded.
     */
    viewIfLoaded: UIKit.UIView
    /**
     * Called after the controller's view is loaded into memory.
     */
    viewDidLoad(): void;
    /**
     * A Boolean value indicating whether the view is currently loaded into memory.
     */
    isViewLoaded: Swift.Bool
    /**
     * The name of the view controller's nib file, if one was specified.
     */
    nibName: Swift.String
    /**
     * The view controller's nib bundle if it exists.
     */
    nibBundle: Foundation.Bundle
    /**
     * The storyboard from which the view controller originated.
     */
    storyboard: UIKit.UIStoryboard
    /**
     * Initiates the segue with the specified identifier from the current view controller's storyboard file. 
     * @paramLabel withIdentifier
     * @paramLabel sender
     */
    performSegue(withIdentifier: Swift.String, sender: any): void;
    /**
     * Determines whether the segue with the specified identifier should be performed.
     * @paramLabel withIdentifier
     * @paramLabel sender
     */
    shouldPerformSegue(withIdentifier: Swift.String, sender: any): Swift.Bool;
    /**
     * Notifies the view controller that a segue is about to be performed.
     * @paramLabel for
     * @paramLabel sender
     */
    prepare(_for: UIKit.UIStoryboardSegue, sender: any): void;
    /**
     * Called on a view controller to determine whether it wants to respond to an unwind action.
     * @paramLabel _
     * @paramLabel from
     * @paramLabel sender
     */
    canPerformUnwindSegueAction(param1: ObjectiveC.Selector, from: UIKit.UIViewController, sender: any): Swift.Bool;
    /**
     * Called on a view controller to determine whether it wants to respond to an unwind action.
     * @paramLabel _
     * @paramLabel from
     * @paramLabel withSender
     */
    canPerformUnwindSegueAction(param1: ObjectiveC.Selector, from: UIKit.UIViewController, withSender: any): Swift.Bool;
    /**
     * Returns an array of child view controllers to search for an unwind segue destination.
     * @paramLabel from
     */
    allowedChildrenForUnwinding(from: UIKit.UIStoryboardUnwindSegueSource): UIKit.UIViewController[];
    /**
     * Returns the child view controller that contains the source of the unwind segue. 
     * @paramLabel _
     */
    childContaining(param1: UIKit.UIStoryboardUnwindSegueSource): UIKit.UIViewController;
    /**
     * Called when an unwind segue action wants to search a container's children for a view controller to handle the unwind action.
     * @paramLabel _
     * @paramLabel from
     * @paramLabel withSender
     */
    forUnwindSegueAction(param1: ObjectiveC.Selector, from: UIKit.UIViewController, withSender: any): UIKit.UIViewController;
    /**
     * Called when an unwind segue transitions to a new view controller.
     * @paramLabel for
     * @paramLabel towards
     */
    unwind(_for: UIKit.UIStoryboardSegue, towards: UIKit.UIViewController): void;
    /**
     * Called when an unwind segue action needs to transition between two view controllers.
     * @paramLabel to
     * @paramLabel from
     * @paramLabel identifier
     */
    segueForUnwinding(to: UIKit.UIViewController, from: UIKit.UIViewController, identifier: Swift.String): UIKit.UIStoryboardSegue;
    /**
     * Notifies the view controller that its view is about to be added to a view hierarchy.
     * @paramLabel _
     */
    viewWillAppear(param1: Swift.Bool): void;
    /**
     * Notifies the view controller that its view was added to a view hierarchy.
     * @paramLabel _
     */
    viewDidAppear(param1: Swift.Bool): void;
    /**
     * Notifies the view controller that its view is about to be removed from a view hierarchy.
     * @paramLabel _
     */
    viewWillDisappear(param1: Swift.Bool): void;
    /**
     * Notifies the view controller that its view was removed from a view hierarchy.
     * @paramLabel _
     */
    viewDidDisappear(param1: Swift.Bool): void;
    /**
     * Called to notify the view controller that its view is about to layout its subviews.
     */
    viewWillLayoutSubviews(): void;
    /**
     * Called to notify the view controller that its view has just laid out its subviews.
     */
    viewDidLayoutSubviews(): void;
    /**
     * A localized string that represents the view this controller manages.
     */
    title: Swift.String
    /**
     * Sent to the view controller when the app receives a memory warning.
     */
    didReceiveMemoryWarning(): void;
    /**
     * The parent view controller of the recipient. 
     */
    parent: UIKit.UIViewController
    /**
     * The view controller that is presented by this view controller, or one of its ancestors in the view controller hierarchy.
     */
    presentedViewController: UIKit.UIViewController
    /**
     * The view controller that presented this view controller.
     */
    presentingViewController: UIKit.UIViewController
    /**
     * A Boolean value that indicates whether this view controller's view is covered when the view controller or one of its descendants presents a view controller.
     */
    definesPresentationContext: Swift.Bool
    /**
     * A Boolean value that indicates whether the view controller specifies the transition style for view controllers it presents.
     */
    providesPresentationContextTransitionStyle: Swift.Bool
    /**
     * A Boolean value that indicates whether an item that previously was focused should again become focused when the item’s view controller becomes visible and focusable.
     */
    restoresFocusAfterTransition: Swift.Bool
    /**
     * The identifier of the focus group that the view controller belongs to.
     */
    focusGroupIdentifier: Swift.String
    /**
     * The base name the view controller uses for logging signposts that annotate user interactions.
     */
    interactionActivityTrackingBaseName: Swift.String
    /**
     * A Boolean value indicating whether the view controller is presenting.
     */
    isBeingPresented: Swift.Bool
    /**
     * A Boolean value indicating whether the view controller is dismissing.
     */
    isBeingDismissed: Swift.Bool
    /**
     * A Boolean value indicating whether the view controller is moving to a parent view controller.
     */
    isMovingToParent: Swift.Bool
    /**
     * A Boolean value indicating whether the view controller is moving from a parent view controller.
     */
    isMovingFromParent: Swift.Bool
    /**
     * Presents a view controller modally.
     * @paramLabel _
     * @paramLabel animated
     * @paramLabel completion
     */
    present(param1: UIKit.UIViewController, animated: Swift.Bool, completion: (param0: void)=> void): void;
    /**
     * Dismisses the view controller that was presented modally by the view controller.
     * @paramLabel animated
     * @paramLabel completion
     */
    dismiss(animated: Swift.Bool, completion: (param0: void)=> void): void;
    /**
     * The transition style to use when presenting the view controller.
     */
    modalTransitionStyle: UIKit.UIModalTransitionStyle
    /**
     * The presentation style for modal view controllers.
     */
    modalPresentationStyle: UIKit.UIModalPresentationStyle
    /**
     * Specifies whether a view controller, presented non-fullscreen, takes over control of status bar appearance from the presenting view controller.
     */
    modalPresentationCapturesStatusBarAppearance: Swift.Bool
    /**
     * Returns a Boolean indicating whether the current input view is dismissed automatically when changing controls. 
     */
    disablesAutomaticKeyboardDismissal: Swift.Bool
    /**
     * The edges that you extend for your view controller. 
     */
    edgesForExtendedLayout: UIKit.UIRectEdge
    /**
     * A Boolean value indicating whether or not the extended layout includes opaque bars.
     */
    extendedLayoutIncludesOpaqueBars: Swift.Bool
    /**
     * A Boolean value that indicates whether the view controller should automatically adjust its scroll view insets.
     */
    automaticallyAdjustsScrollViewInsets: Swift.Bool
    /**
     * Sets the scroll view that bars observe for all edges of the view.
     * @paramLabel _
     * @paramLabel for
     */
    setContentScrollView(param1: UIKit.UIScrollView, _for: UIKit.NSDirectionalRectEdge): void;
    /**
     * Returns the scroll view the view controller observes for the specified edge.
     * @paramLabel for
     */
    contentScrollView(_for: UIKit.NSDirectionalRectEdge): UIKit.UIScrollView;
    /**
     * The preferred size for the view controller’s view.
     */
    preferredContentSize: CoreFoundation.CGSize
    /**
     * The preferred status bar style for the view controller.
     */
    preferredStatusBarStyle: UIKit.UIStatusBarStyle
    /**
     * Specifies whether the view controller prefers the status bar to be hidden or shown.
     */
    prefersStatusBarHidden: Swift.Bool
    /**
     * Specifies the animation style to use for hiding and showing the status bar for the view controller.
     */
    preferredStatusBarUpdateAnimation: UIKit.UIStatusBarAnimation
    /**
     * Indicates to the system that the view controller status bar attributes have changed.
     */
    setNeedsStatusBarAppearanceUpdate(): void;
    /**
     * Returns the view controller that responds to the action.
     * @paramLabel forAction
     * @paramLabel sender
     */
    targetViewController(forAction: ObjectiveC.Selector, sender: any): UIKit.UIViewController;
    /**
     * Presents a view controller in a primary context. 
     * @paramLabel _
     * @paramLabel sender
     */
    show(param1: UIKit.UIViewController, sender: any): void;
    /**
     * Presents a view controller in a secondary (or detail) context.
     * @paramLabel _
     * @paramLabel sender
     */
    showDetailViewController(param1: UIKit.UIViewController, sender: any): void;
    /**
     * The user interface style adopted by the view controller and all of its children.
     */
    overrideUserInterfaceStyle: UIKit.UIUserInterfaceStyle
    /**
     * Creates a view controller with data in an unarchiver.
     */
    constructor();
    /**
     * Posted when a split view controller is expanded or collapsed.
     */
    static showDetailTargetDidChangeNotification: Foundation.NSNotification.Name
    /**
     * Raised if the view controller hierarchy is inconsistent with the view hierarchy.
     */
    static hierarchyInconsistencyException: Foundation.NSExceptionName
    /**
     * Attempts to rotate all windows to the orientation of the device.
     */
    static attemptRotationToDeviceOrientation(): void;
    /**
     * A Boolean value that indicates whether the view controller’s contents should autorotate.
     */
    shouldAutorotate: Swift.Bool
    /**
     * The interface orientations that the view controller supports.
     */
    supportedInterfaceOrientations: UIKit.UIInterfaceOrientationMask
    /**
     * The interface orientation to use when presenting the view controller. 
     */
    preferredInterfaceOrientationForPresentation: UIKit.UIInterfaceOrientation
    /**
     * Notifies the view controller about a change in supported interface orientations or preferred interface orientation for presentation.
     */
    setNeedsUpdateOfSupportedInterfaceOrientations(): void;
    /**
     * Returns the header view to transition during an interface orientation change.
     */
    rotatingHeaderView(): UIKit.UIView;
    /**
     * Returns the footer view to transition during an interface orientation change.
     */
    rotatingFooterView(): UIKit.UIView;
    /**
     * Convenience property that provides the current orientation of the interface, meaningful only if the view controller is taking up the full screen.
     */
    interfaceOrientation: UIKit.UIInterfaceOrientation
    /**
     * Sent to the view controller just before the user interface begins rotating.
     * @paramLabel to
     * @paramLabel duration
     */
    willRotate(to: UIKit.UIInterfaceOrientation, duration: Swift.Double): void;
    /**
     * Sent to the view controller after the user interface rotates.
     * @paramLabel from
     */
    didRotate(from: UIKit.UIInterfaceOrientation): void;
    /**
     * Sent to the view controller before performing a one-step user interface rotation.
     * @paramLabel to
     * @paramLabel duration
     */
    willAnimateRotation(to: UIKit.UIInterfaceOrientation, duration: Swift.Double): void;
    /**
     * A Boolean value indicating whether the view controller currently allows the user to edit the view contents.
     */
    isEditing: Swift.Bool
    /**
     * Sets whether the view controller shows an editable view.
     * @paramLabel _
     * @paramLabel animated
     */
    setEditing(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * Returns a bar button item that toggles its title and associated state between Edit and Done.
     */
    editButtonItem: UIKit.UIBarButtonItem
    /**
     * The search display controller associated with the view controller.
     */
    searchDisplayController: UIKit.UISearchDisplayController
    /**
     * An array of view controllers that are children of the current view controller.
     */
    children: UIKit.UIViewController[]
    /**
     * Adds the specified view controller as a child of the current view controller.
     * @paramLabel _
     */
    addChild(param1: UIKit.UIViewController): void;
    /**
     * Removes the view controller from its parent.
     */
    removeFromParent(): void;
    /**
     * Transitions between two of the view controller's child view controllers.
     * @paramLabel from
     * @paramLabel to
     * @paramLabel duration
     * @paramLabel options
     * @paramLabel animations
     * @paramLabel completion
     */
    transition(from: UIKit.UIViewController, to: UIKit.UIViewController, duration: Swift.Double, options: UIKit.UIView.AnimationOptions, animations: (param0: void)=> void, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Tells a child controller its appearance is about to change.
     * @paramLabel _
     * @paramLabel animated
     */
    beginAppearanceTransition(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * Tells a child controller its appearance has changed.
     */
    endAppearanceTransition(): void;
    /**
     * Called when the system needs the view controller to use for determining status bar style.
     */
    childForStatusBarStyle: UIKit.UIViewController
    /**
     * The view controller to use for determining the hidden state of the status bar.
     */
    childForStatusBarHidden: UIKit.UIViewController
    /**
     * Changes the traits assigned to the specified child view controller.
     * @paramLabel _
     * @paramLabel forChild
     */
    setOverrideTraitCollection(param1: UIKit.UITraitCollection, forChild: UIKit.UIViewController): void;
    /**
     * Retrieves the trait collection for a child view controller.
     * @paramLabel forChild
     */
    overrideTraitCollection(forChild: UIKit.UIViewController): UIKit.UITraitCollection;
    /**
     * Returns a Boolean value indicating whether rotation methods are forwarded to child view controllers.
     */
    shouldAutomaticallyForwardRotationMethods(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether appearance methods are forwarded to child view controllers.
     */
    shouldAutomaticallyForwardAppearanceMethods: Swift.Bool
    /**
     * Called just before the view controller is added or removed from a container view controller.
     * @paramLabel toParent
     */
    willMove(toParent: UIKit.UIViewController): void;
    /**
     * Called after the view controller is added or removed from a container view controller.
     * @paramLabel toParent
     */
    didMove(toParent: UIKit.UIViewController): void;
    /**
     * The identifier that determines whether the view controller supports state restoration.
     */
    restorationIdentifier: Swift.String
    /**
     * The class responsible for recreating this view controller when restoring the app's state. 
     */
    restorationClass: UIKit.UIViewControllerRestoration.Type
    /**
     * Encodes state-related information for the view controller.
     * @paramLabel with
     */
    encodeRestorableState(_with: Foundation.NSCoder): void;
    /**
     * Decodes and restores state-related information for the view controller.
     * @paramLabel with
     */
    decodeRestorableState(_with: Foundation.NSCoder): void;
    /**
     * Called on restored view controllers after other object decoding is complete.
     */
    applicationFinishedRestoringState(): void;
    /**
     * Called when the view controller's view needs to update its constraints.
     */
    updateViewConstraints(): void;
    /**
     * The delegate object that provides transition animator, interactive controller, and custom presentation controller objects.
     */
    transitioningDelegate: UIKit.UIViewControllerTransitioningDelegate
    /**
     * Indicates the highest vertical extent for your onscreen content, for use with Auto Layout constraints.
     */
    topLayoutGuide: UIKit.UILayoutSupport
    /**
     * Indicates the lowest vertical extent for your onscreen content, for use with Auto Layout constraints.
     */
    bottomLayoutGuide: UIKit.UILayoutSupport
    /**
     * Custom insets that you specify to modify the view controller's safe area. 
     */
    additionalSafeAreaInsets: UIKit.UIEdgeInsets
    /**
     * The minimum layout margins for the view controller's root view.  
     */
    systemMinimumLayoutMargins: UIKit.NSDirectionalEdgeInsets
    /**
     * A Boolean value indicating whether the view controller's view uses the system-defined minimum layout margins.
     */
    viewRespectsSystemMinimumLayoutMargins: Swift.Bool
    /**
     * Called to notify the view controller that the layout margins of its root view changed.
     */
    viewLayoutMarginsDidChange(): void;
    /**
     * Called to notify the view controller that the safe area insets of its root view changed.
     */
    viewSafeAreaInsetsDidChange(): void;
    /**
     * Associates the specified keyboard shortcut with the view controller.
     * @paramLabel _
     */
    addKeyCommand(param1: UIKit.UIKeyCommand): void;
    /**
     * Removes the key command from the view controller.
     * @paramLabel _
     */
    removeKeyCommand(param1: UIKit.UIKeyCommand): void;
    /**
     * A Boolean value indicating whether the view controller performs menu-related actions.
     */
    performsActionsWhilePresentingModally: Swift.Bool
    /**
     * Returns the extension context of the view controller.
     */
    extensionContext: Foundation.NSExtensionContext
    /**
     * The presentation controller that’s managing the current view controller.
     */
    presentationController: UIKit.UIPresentationController
    /**
     * The sheet presentation controller for the view controller.
     */
    sheetPresentationController: UIKit.UISheetPresentationController
    /**
     * The nearest popover presentation controller that is managing the current view controller.
     */
    popoverPresentationController: UIKit.UIPopoverPresentationController
    /**
     * The presentation controller that’s managing the view controller.
     */
    activePresentationController: UIKit.UIPresentationController
    /**
     * A Boolean value indicating whether the view controller enforces a modal behavior.
     */
    isModalInPresentation: Swift.Bool
    /**
     * Registers a view controller to participate with 3D Touch preview (peek) and commit (pop).
     * @paramLabel with
     * @paramLabel sourceView
     */
    registerForPreviewing(_with: UIKit.UIViewControllerPreviewingDelegate, sourceView: UIKit.UIView): UIKit.UIViewControllerPreviewing;
    /**
     * Unregisters a previously registered view controller identified by its context object.
     * @paramLabel withContext
     */
    unregisterForPreviewing(withContext: UIKit.UIViewControllerPreviewing): void;
    /**
     * Returns the child view controller that should be queried to see if its gestures should take precedence.
     */
    childForScreenEdgesDeferringSystemGestures: UIKit.UIViewController
    /**
     * The screen edges for which you want your gestures to take precedence over the system gestures
     */
    preferredScreenEdgesDeferringSystemGestures: UIKit.UIRectEdge
    /**
     * Notifies the system of changes to the screen edges that defer system gestures.
     */
    setNeedsUpdateOfScreenEdgesDeferringSystemGestures(): void;
    /**
     * Returns the child view controller that is consulted about its preference for displaying a visual indicator for returning to the Home screen.
     */
    childForHomeIndicatorAutoHidden: UIKit.UIViewController
    /**
     * Returns a Boolean indicating whether the system is allowed to hide the visual indicator for returning to the Home screen.
     */
    prefersHomeIndicatorAutoHidden: Swift.Bool
    /**
     * Notifies UIKit that your view controller updated its preference regarding the visual indicator for returning to the Home screen.
     */
    setNeedsUpdateOfHomeIndicatorAutoHidden(): void;
    /**
     * A child view controller to query for the pointer lock preference.
     */
    childViewControllerForPointerLock: UIKit.UIViewController
    /**
     * A Boolean value that indicates whether the view controller prefers to lock the pointer to a specific scene.
     */
    prefersPointerLocked: Swift.Bool
    /**
     * Indicates that the view controller changed the pointer lock preference.
     */
    setNeedsUpdateOfPrefersPointerLocked(): void;
    /**
     * The quick actions displayed when a user swipes upward on a 3D Touch preview.
     */
    previewActionItems: UIKit.UIPreviewActionItem[]
    /**
     * The navigation item used to represent the view controller in a parent's navigation bar.
     */
    navigationItem: UIKit.UINavigationItem
    /**
     * A Boolean value indicating whether the toolbar at the bottom of the screen is hidden when the view controller is pushed on to a navigation controller.
     */
    hidesBottomBarWhenPushed: Swift.Bool
    /**
     * The nearest ancestor in the view controller hierarchy that is a navigation controller.
     */
    navigationController: UIKit.UINavigationController
    /**
     * The toolbar items associated with the view controller.
     */
    toolbarItems: UIKit.UIBarButtonItem[]
    /**
     * Sets the toolbar items to be displayed along with the view controller.
     * @paramLabel _
     * @paramLabel animated
     */
    setToolbarItems(param1: UIKit.UIBarButtonItem[], animated: Swift.Bool): void;
    /**
     * A Boolean value indicating whether the view controller should be presented modally by a popover.
     */
    isModalInPopover: Swift.Bool
    /**
     * Returns the active transition coordinator object.
     */
    transitionCoordinator: UIKit.UIViewControllerTransitionCoordinator
    /**
     * The nearest ancestor in the view controller hierarchy that is a split view controller.
     */
    splitViewController: UIKit.UISplitViewController
    /**
     * Called when a split view controller transitions to a compact-width size class.
     * @paramLabel _
     * @paramLabel for
     */
    collapseSecondaryViewController(param1: UIKit.UIViewController, _for: UIKit.UISplitViewController): void;
    /**
     * Called when a split view controller transitions to a regular-width size class.
     * @paramLabel for
     */
    separateSecondaryViewController(_for: UIKit.UISplitViewController): UIKit.UIViewController;
    /**
     * The tab bar item that represents the view controller when added to a tab bar controller.
     */
    tabBarItem: UIKit.UITabBarItem
    /**
     * The nearest ancestor in the view controller hierarchy that is a tab bar controller.
     */
    tabBarController: UIKit.UITabBarController
    /**
     * Sets the scroll view that bars observe for all edges of the view.
     * @paramLabel _
     */
    setContentScrollView(param1: UIKit.UIScrollView): void;
}