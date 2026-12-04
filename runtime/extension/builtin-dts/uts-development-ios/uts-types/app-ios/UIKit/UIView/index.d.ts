export * from "./Invalidations"
export * from "./Invalidating"
export * from "./TintAdjustmentMode"
export * from "./SystemAnimation"
export * from "./KeyframeAnimationOptions"
export * from "./AnimationOptions"
export * from "./AutoresizingMask"
export * from "./AnimationTransition"
export * from "./ContentMode"
export * from "./AnimationCurve"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as QuartzCore from 'QuartzCore';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object that manages the content for a rectangular area on the screen.
 */
export class UIView extends UIKit.UIResponder{
    /**
     * Returns the class used to create the layer for instances of this class.
     */
    static layerClass: Swift.AnyObject.Type
    /**
     * Initializes and returns a newly allocated view object with the specified frame rectangle.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Initializes and returns a newly allocated view object with the specified frame rectangle.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * A Boolean value that determines whether user events are ignored and removed from the event queue.
     */
    isUserInteractionEnabled: Swift.Bool
    /**
     * An integer that you can use to identify view objects in your application.
     */
    tag: Swift.Int
    /**
     * The view’s Core Animation layer used for rendering.
     */
    layer: QuartzCore.CALayer
    /**
     * A Boolean value that indicates whether the view is currently capable of being focused.
     */
    canBecomeFocused: Swift.Bool
    /**
     * A Boolean value that indicates whether the item is currently focused.
     */
    isFocused: Swift.Bool
    /**
     * The identifier of the focus group that this view belongs to.
     */
    focusGroupIdentifier: Swift.String
    /**
     * The importance of the item within a focus group, used by the focus system to determine the group’s primary item.
     */
    focusGroupPriority: UIKit.UIFocusGroupPriority
    /**
     * The visual effect to apply when the view becomes focused.
     */
    focusEffect: UIKit.UIFocusEffect
    /**
     * A semantic description of the view’s contents, used to determine whether the view should be flipped when switching between left-to-right and right-to-left layouts.
     */
    semanticContentAttribute: UIKit.UISemanticContentAttribute
    /**
     * Returns the layout direction implied by the specified semantic content attribute, relative to the specified layout direction.
     * @paramLabel for
     */
    static userInterfaceLayoutDirection(_for: UIKit.UISemanticContentAttribute): UIKit.UIUserInterfaceLayoutDirection;
    /**
     * Returns the layout direction implied by the specified semantic content attribute, relative to the specified layout direction.
     * @paramLabel for
     * @paramLabel relativeTo
     */
    static userInterfaceLayoutDirection(_for: UIKit.UISemanticContentAttribute, relativeTo: UIKit.UIUserInterfaceLayoutDirection): UIKit.UIUserInterfaceLayoutDirection;
    /**
     * The user interface layout direction appropriate for arranging the immediate content of the view.
     */
    effectiveUserInterfaceLayoutDirection: UIKit.UIUserInterfaceLayoutDirection
    /**
     * Initializes and returns a newly allocated view object with the specified frame rectangle.
     */
    constructor();
    /**
     * The absence of an intrinsic metric for a given numeric view property.
     */
    static noIntrinsicMetric: CoreGraphics.CGFloat
    /**
     * The option to use the smallest possible size.
     */
    static layoutFittingCompressedSize: CoreFoundation.CGSize
    /**
     * The option to use the largest possible size.
     */
    static layoutFittingExpandedSize: CoreFoundation.CGSize
    /**
     * The frame rectangle, which describes the view’s location and size in its superview’s coordinate system.
     */
    frame: CoreFoundation.CGRect
    /**
     * The bounds rectangle, which describes the view’s location and size in its own coordinate system.
     */
    bounds: CoreFoundation.CGRect
    /**
     * The center point of the view's frame rectangle.
     */
    center: CoreFoundation.CGPoint
    /**
     * Specifies the transform applied to the view, relative to the center of its bounds.
     */
    transform: CoreFoundation.CGAffineTransform
    /**
     * The three-dimensional transform to apply to the view.
     */
    transform3D: QuartzCore.CATransform3D
    /**
     * The scale factor applied to the view.
     */
    contentScaleFactor: CoreGraphics.CGFloat
    /**
     * The anchor point of the view’s bounds rectangle.
     */
    anchorPoint: CoreFoundation.CGPoint
    /**
     * A Boolean value that indicates whether the view receives more than one touch at a time.
     */
    isMultipleTouchEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver handles touch events exclusively.
     */
    isExclusiveTouch: Swift.Bool
    /**
     * Returns the farthest descendant of the receiver in the view hierarchy (including itself) that contains a specified point.
     * @paramLabel _
     * @paramLabel with
     */
    hitTest(param1: CoreFoundation.CGPoint, _with: UIKit.UIEvent): UIKit.UIView;
    /**
     * Returns a Boolean value indicating whether the receiver contains the specified point.
     * @paramLabel inside
     * @paramLabel with
     */
    point(inside: CoreFoundation.CGPoint, _with: UIKit.UIEvent): Swift.Bool;
    /**
     * Converts a rectangle from the coordinate system of another view to that of the receiver.
     * @paramLabel _
     * @paramLabel to
     */
    convert(param1: CoreFoundation.CGPoint, to: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * Converts a rectangle from the coordinate system of another view to that of the receiver.
     * @paramLabel _
     * @paramLabel from
     */
    convert(param1: CoreFoundation.CGPoint, from: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * Converts a rectangle from the coordinate system of another view to that of the receiver.
     * @paramLabel _
     * @paramLabel to
     */
    convert(param1: CoreFoundation.CGRect, to: UIKit.UIView): CoreFoundation.CGRect;
    /**
     * Converts a rectangle from the coordinate system of another view to that of the receiver.
     * @paramLabel _
     * @paramLabel from
     */
    convert(param1: CoreFoundation.CGRect, from: UIKit.UIView): CoreFoundation.CGRect;
    /**
     * A Boolean value that determines whether the receiver automatically resizes its subviews when its bounds change.
     */
    autoresizesSubviews: Swift.Bool
    /**
     * An integer bit mask that determines how the receiver resizes itself when its superview’s bounds change.
     */
    autoresizingMask: UIKit.UIView.AutoresizingMask
    /**
     * Asks the view to calculate and return the size that best fits the specified size.
     * @paramLabel _
     */
    sizeThatFits(param1: CoreFoundation.CGSize): CoreFoundation.CGSize;
    /**
     * Resizes and moves the receiver view so it just encloses its subviews.
     */
    sizeToFit(): void;
    /**
     * The receiver’s superview, or 
 if it has none.
     */
    superview: UIKit.UIView
    /**
     * The receiver’s immediate subviews.
     */
    subviews: UIKit.UIView[]
    /**
     * The receiver’s window object, or 
 if it has none.
     */
    window: UIKit.UIWindow
    /**
     * Unlinks the view from its superview and its window, and removes it from the responder chain.
     */
    removeFromSuperview(): void;
    /**
     * Inserts a view below another view in the view hierarchy.
     * @paramLabel _
     * @paramLabel at
     */
    insertSubview(param1: UIKit.UIView, at: Swift.Int): void;
    /**
     * Exchanges the subviews at the specified indices. 
     * @paramLabel at
     * @paramLabel withSubviewAt
     */
    exchangeSubview(at: Swift.Int, withSubviewAt: Swift.Int): void;
    /**
     * Adds a view to the end of the receiver’s list of subviews. 
     * @paramLabel _
     */
    addSubview(param1: UIKit.UIView): void;
    /**
     * Inserts a view below another view in the view hierarchy.
     * @paramLabel _
     * @paramLabel belowSubview
     */
    insertSubview(param1: UIKit.UIView, belowSubview: UIKit.UIView): void;
    /**
     * Inserts a view below another view in the view hierarchy.
     * @paramLabel _
     * @paramLabel aboveSubview
     */
    insertSubview(param1: UIKit.UIView, aboveSubview: UIKit.UIView): void;
    /**
     * Moves the specified subview so that it appears on top of its siblings.
     * @paramLabel _
     */
    bringSubviewToFront(param1: UIKit.UIView): void;
    /**
     * Moves the specified subview so that it appears behind its siblings.
     * @paramLabel _
     */
    sendSubviewToBack(param1: UIKit.UIView): void;
    /**
     * Tells the view that a subview was added.
     * @paramLabel _
     */
    didAddSubview(param1: UIKit.UIView): void;
    /**
     * Tells the view that a subview is about to be removed.
     * @paramLabel _
     */
    willRemoveSubview(param1: UIKit.UIView): void;
    /**
     * Tells the view that its window object is about to change. 
     * @paramLabel toSuperview
     */
    willMove(toSuperview: UIKit.UIView): void;
    /**
     * Tells the view that its superview changed. 
     */
    didMoveToSuperview(): void;
    /**
     * Tells the view that its window object is about to change. 
     * @paramLabel toWindow
     */
    willMove(toWindow: UIKit.UIWindow): void;
    /**
     * Tells the view that its window object changed.
     */
    didMoveToWindow(): void;
    /**
     * Returns a Boolean value indicating whether the receiver is a subview of a given view or identical to that view.
     * @paramLabel of
     */
    isDescendant(of: UIKit.UIView): Swift.Bool;
    /**
     * Returns the view whose tag matches the specified value.
     * @paramLabel _
     */
    viewWithTag(param1: Swift.Int): UIKit.UIView;
    /**
     * Invalidates the current layout of the receiver and triggers a layout update during the next update cycle.
     */
    setNeedsLayout(): void;
    /**
     * Lays out the subviews immediately, if layout updates are pending.
     */
    layoutIfNeeded(): void;
    /**
     * Lays out subviews.
     */
    layoutSubviews(): void;
    /**
     * The default spacing to use when laying out content in the view. 
     */
    layoutMargins: UIKit.UIEdgeInsets
    /**
     * The default spacing to use when laying out content in a view, taking into account the current language direction.
     */
    directionalLayoutMargins: UIKit.NSDirectionalEdgeInsets
    /**
     * A Boolean value indicating whether the current view also respects the margins of its superview. 
     */
    preservesSuperviewLayoutMargins: Swift.Bool
    /**
     * A Boolean value indicating whether the view's layout margins are updated automatically to reflect the safe area.
     */
    insetsLayoutMarginsFromSafeArea: Swift.Bool
    /**
     * Notifies the view that the layout margins changed. 
     */
    layoutMarginsDidChange(): void;
    /**
     * The insets that you use to determine the safe area for this view.
     */
    safeAreaInsets: UIKit.UIEdgeInsets
    /**
     * Called when the safe area of the view changes.
     */
    safeAreaInsetsDidChange(): void;
    /**
     * A layout guide representing the view’s margins.
     */
    layoutMarginsGuide: UIKit.UILayoutGuide
    /**
     * A layout guide representing an area with a readable width within the view.
     */
    readableContentGuide: UIKit.UILayoutGuide
    /**
     * The layout guide representing the portion of your view that is unobscured by bars and other content.
     */
    safeAreaLayoutGuide: UIKit.UILayoutGuide
    /**
     * A layout guide that tracks the keyboard’s position in your app’s layout.
     */
    keyboardLayoutGuide: UIKit.UIKeyboardLayoutGuide
    /**
     * Implemented to draw the view’s content for printing.
     * @paramLabel _
     */
    draw(param1: CoreFoundation.CGRect): void;
    /**
     * Marks the specified rectangle of the receiver as needing to be redrawn.
     */
    setNeedsDisplay(): void;
    /**
     * Marks the specified rectangle of the receiver as needing to be redrawn.
     * @paramLabel _
     */
    setNeedsDisplay(param1: CoreFoundation.CGRect): void;
    /**
     * A Boolean value that determines whether subviews are confined to the bounds of the view.
     */
    clipsToBounds: Swift.Bool
    /**
     * The view’s background color.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The view’s alpha value.
     */
    alpha: CoreGraphics.CGFloat
    /**
     * A Boolean value that determines whether the view is opaque.
     */
    isOpaque: Swift.Bool
    /**
     * A Boolean value that determines whether the view’s bounds should be automatically cleared before drawing.
     */
    clearsContextBeforeDrawing: Swift.Bool
    /**
     * A Boolean value that determines whether the view is hidden.
     */
    isHidden: Swift.Bool
    /**
     * A flag used to determine how a view lays out its content when its bounds change.
     */
    contentMode: UIKit.UIView.ContentMode
    /**
     * An optional view whose alpha channel is used to mask a view’s content.
     */
    mask: UIKit.UIView
    /**
     * The first nondefault tint color value in the view’s hierarchy, ascending from and starting with the view itself.
     */
    tintColor: UIKit.UIColor
    /**
     * The first non-default tint adjustment mode value in the view’s hierarchy, ascending from and starting with the view itself.
     */
    tintAdjustmentMode: UIKit.UIView.TintAdjustmentMode
    /**
     * Called by the system when the 
 property changes.
     */
    tintColorDidChange(): void;
    /**
     * Sets whether animations are enabled.
     * @paramLabel _
     */
    static setAnimationsEnabled(param1: Swift.Bool): void;
    /**
     * Returns a Boolean value indicating whether animations are enabled.
     */
    static areAnimationsEnabled: Swift.Bool
    /**
     * Disables a view transition animation.
     * @paramLabel _
     */
    static performWithoutAnimation(param1: (param0: void)=> void): void;
    /**
     * Returns the inherited duration of the current animation.
     */
    static inheritedAnimationDuration: Swift.Double
    /**
     * Performs a view animation using a timing curve corresponding to the motion of a physical spring.
     * @paramLabel withDuration
     * @paramLabel delay
     * @paramLabel options
     * @paramLabel animations
     * @paramLabel completion
     */
    static animate(withDuration: Swift.Double, delay: Swift.Double, options: UIKit.UIView.AnimationOptions, animations: (param0: void)=> void, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Performs a view animation using a timing curve corresponding to the motion of a physical spring.
     * @paramLabel withDuration
     * @paramLabel animations
     * @paramLabel completion
     */
    static animate(withDuration: Swift.Double, animations: (param0: void)=> void, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Performs a view animation using a timing curve corresponding to the motion of a physical spring.
     * @paramLabel withDuration
     * @paramLabel animations
     */
    static animate(withDuration: Swift.Double, animations: (param0: void)=> void): void;
    /**
     * Performs a view animation using a timing curve corresponding to the motion of a physical spring.
     * @paramLabel withDuration
     * @paramLabel delay
     * @paramLabel usingSpringWithDamping
     * @paramLabel initialSpringVelocity
     * @paramLabel options
     * @paramLabel animations
     * @paramLabel completion
     */
    static animate(withDuration: Swift.Double, delay: Swift.Double, usingSpringWithDamping: CoreGraphics.CGFloat, initialSpringVelocity: CoreGraphics.CGFloat, options: UIKit.UIView.AnimationOptions, animations: (param0: void)=> void, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Creates a transition animation between the specified views using the given parameters.
     * @paramLabel with
     * @paramLabel duration
     * @paramLabel options
     * @paramLabel animations
     * @paramLabel completion
     */
    static transition(_with: UIKit.UIView, duration: Swift.Double, options: UIKit.UIView.AnimationOptions, animations: (param0: void)=> void, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Creates a transition animation between the specified views using the given parameters.
     * @paramLabel from
     * @paramLabel to
     * @paramLabel duration
     * @paramLabel options
     * @paramLabel completion
     */
    static transition(from: UIKit.UIView, to: UIKit.UIView, duration: Swift.Double, options: UIKit.UIView.AnimationOptions, completion: (param0: (Swift.Bool))=> void): void;
    /**
     *  Performs a specified system-provided animation on one or more views, along with optional parallel animations that you define.
     * @paramLabel _
     * @paramLabel on
     * @paramLabel options
     * @paramLabel animations
     * @paramLabel completion
     */
    static perform(param1: UIKit.UIView.SystemAnimation, on: UIKit.UIView[], options: UIKit.UIView.AnimationOptions, animations: (param0: void)=> void, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Repeats the specified animations a specific number of times, optionally running the animation forward and backward.
     * @paramLabel withRepeatCount
     * @paramLabel autoreverses
     * @paramLabel animations
     */
    static modifyAnimations(withRepeatCount: CoreGraphics.CGFloat, autoreverses: Swift.Bool, animations: (param0: void)=> void): void;
    /**
     * Creates an animation block object that can be used to set up keyframe-based animations for the current view.
     * @paramLabel withDuration
     * @paramLabel delay
     * @paramLabel options
     * @paramLabel animations
     * @paramLabel completion
     */
    static animateKeyframes(withDuration: Swift.Double, delay: Swift.Double, options: UIKit.UIView.KeyframeAnimationOptions, animations: (param0: void)=> void, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Creates an animation block object that can be used to set up keyframe-based animations for the current view.
     * @paramLabel withDuration
     * @paramLabel delay
     * @paramLabel options
     * @paramLabel animations
     */
    static animateKeyframes(withDuration: Swift.Double, delay: Swift.Double, options: UIKit.UIView.KeyframeAnimationOptions, animations: (param0: void)=> void): Swift.Bool;
    /**
     * Specifies the timing and animation values for a single frame of a keyframe animation.
     * @paramLabel withRelativeStartTime
     * @paramLabel relativeDuration
     * @paramLabel animations
     */
    static addKeyframe(withRelativeStartTime: Swift.Double, relativeDuration: Swift.Double, animations: (param0: void)=> void): void;
    /**
     * The gesture-recognizer objects currently attached to the view.
     */
    gestureRecognizers: UIKit.UIGestureRecognizer[]
    /**
     * Attaches a gesture recognizer to the view.
     * @paramLabel _
     */
    addGestureRecognizer(param1: UIKit.UIGestureRecognizer): void;
    /**
     * Detaches a gesture recognizer from the receiving view.
     * @paramLabel _
     */
    removeGestureRecognizer(param1: UIKit.UIGestureRecognizer): void;
    /**
     * Asks the view if the gesture recognizer should be allowed to continue tracking touch events.
     * @paramLabel _
     */
    gestureRecognizerShouldBegin(param1: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * Begins applying a motion effect to the view.
     * @paramLabel _
     */
    addMotionEffect(param1: UIKit.UIMotionEffect): void;
    /**
     * Stops applying a motion effect to the view.
     * @paramLabel _
     */
    removeMotionEffect(param1: UIKit.UIMotionEffect): void;
    /**
     * The array of motion effects for the view.
     */
    motionEffects: UIKit.UIMotionEffect[]
    /**
     * The constraints held by the view.
     */
    constraints: UIKit.NSLayoutConstraint[]
    /**
     * Adds a constraint on the layout of the receiving view or its subviews.
     * @paramLabel _
     */
    addConstraint(param1: UIKit.NSLayoutConstraint): void;
    /**
     * Adds multiple constraints on the layout of the receiving view or its subviews.
     * @paramLabel _
     */
    addConstraints(param1: UIKit.NSLayoutConstraint[]): void;
    /**
     * Removes the specified constraint from the view.
     * @paramLabel _
     */
    removeConstraint(param1: UIKit.NSLayoutConstraint): void;
    /**
     * Removes the specified constraints from the view.
     * @paramLabel _
     */
    removeConstraints(param1: UIKit.NSLayoutConstraint[]): void;
    /**
     * Updates the constraints for the receiving view and its subviews.
     */
    updateConstraintsIfNeeded(): void;
    /**
     * Updates constraints for the view.
     */
    updateConstraints(): void;
    /**
     * A Boolean value that determines whether the view’s constraints need updating.
     */
    needsUpdateConstraints(): Swift.Bool;
    /**
     * Controls whether the view’s constraints need updating.
     */
    setNeedsUpdateConstraints(): void;
    /**
     * A Boolean value that determines whether the view’s autoresizing mask is translated into Auto Layout constraints.
     */
    translatesAutoresizingMaskIntoConstraints: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver depends on the constraint-based layout system.
     */
    static requiresConstraintBasedLayout: Swift.Bool
    /**
     * Returns the view’s alignment rectangle for a given frame.
     * @paramLabel forFrame
     */
    alignmentRect(forFrame: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the view’s frame for a given alignment rectangle.
     * @paramLabel forAlignmentRect
     */
    frame(forAlignmentRect: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * The insets from the view’s frame that define its alignment rectangle.
     */
    alignmentRectInsets: UIKit.UIEdgeInsets
    /**
     * Returns a view used to satisfy baseline constraints.
     */
    forBaselineLayout(): UIKit.UIView;
    /**
     * Returns a view used to satisfy first baseline constraints.
     */
    forFirstBaselineLayout: UIKit.UIView
    /**
     * Returns a view used to satisfy last baseline constraints.
     */
    forLastBaselineLayout: UIKit.UIView
    /**
     * The natural size for the receiving view, considering only properties of the view itself.
     */
    intrinsicContentSize: CoreFoundation.CGSize
    /**
     * Invalidates the view’s intrinsic content size.
     */
    invalidateIntrinsicContentSize(): void;
    /**
     * Returns the priority with which a view resists being made larger than its intrinsic size.
     * @paramLabel for
     */
    contentHuggingPriority(_for: UIKit.NSLayoutConstraint.Axis): UIKit.UILayoutPriority;
    /**
     * Sets the priority with which a view resists being made larger than its intrinsic size.
     * @paramLabel _
     * @paramLabel for
     */
    setContentHuggingPriority(param1: UIKit.UILayoutPriority, _for: UIKit.NSLayoutConstraint.Axis): void;
    /**
     * Returns the priority with which a view resists being made smaller than its intrinsic size.
     * @paramLabel for
     */
    contentCompressionResistancePriority(_for: UIKit.NSLayoutConstraint.Axis): UIKit.UILayoutPriority;
    /**
     * Sets the priority with which a view resists being made smaller than its intrinsic size.
     * @paramLabel _
     * @paramLabel for
     */
    setContentCompressionResistancePriority(param1: UIKit.UILayoutPriority, _for: UIKit.NSLayoutConstraint.Axis): void;
    /**
     * Returns the optimal size of the view based on its constraints and the specified fitting priorities.
     * @paramLabel _
     */
    systemLayoutSizeFitting(param1: CoreFoundation.CGSize): CoreFoundation.CGSize;
    /**
     * Returns the optimal size of the view based on its constraints and the specified fitting priorities.
     * @paramLabel _
     * @paramLabel withHorizontalFittingPriority
     * @paramLabel verticalFittingPriority
     */
    systemLayoutSizeFitting(param1: CoreFoundation.CGSize, withHorizontalFittingPriority: UIKit.UILayoutPriority, verticalFittingPriority: UIKit.UILayoutPriority): CoreFoundation.CGSize;
    /**
     * The array of layout guide objects owned by this view.
     */
    layoutGuides: UIKit.UILayoutGuide[]
    /**
     * Adds the specified layout guide to the view.
     * @paramLabel _
     */
    addLayoutGuide(param1: UIKit.UILayoutGuide): void;
    /**
     * Removes the specified layout guide from the view.
     * @paramLabel _
     */
    removeLayoutGuide(param1: UIKit.UILayoutGuide): void;
    /**
     * A layout anchor representing the leading edge of the view’s frame.
     */
    leadingAnchor: UIKit.NSLayoutXAxisAnchor
    /**
     * A layout anchor representing the trailing edge of the view’s frame.
     */
    trailingAnchor: UIKit.NSLayoutXAxisAnchor
    /**
     * A layout anchor representing the left edge of the view’s frame.
     */
    leftAnchor: UIKit.NSLayoutXAxisAnchor
    /**
     * A layout anchor representing the right edge of the view’s frame.
     */
    rightAnchor: UIKit.NSLayoutXAxisAnchor
    /**
     * A layout anchor representing the top edge of the view’s frame.
     */
    topAnchor: UIKit.NSLayoutYAxisAnchor
    /**
     * A layout anchor representing the bottom edge of the view’s frame.
     */
    bottomAnchor: UIKit.NSLayoutYAxisAnchor
    /**
     * A layout anchor representing the width of the view’s frame.
     */
    widthAnchor: UIKit.NSLayoutDimension
    /**
     * A layout anchor representing the height of the view’s frame.
     */
    heightAnchor: UIKit.NSLayoutDimension
    /**
     * A layout anchor representing the horizontal center of the view’s frame.
     */
    centerXAnchor: UIKit.NSLayoutXAxisAnchor
    /**
     * A layout anchor representing the vertical center of the view’s frame.
     */
    centerYAnchor: UIKit.NSLayoutYAxisAnchor
    /**
     * A layout anchor representing the baseline for the topmost line of text in the view.
     */
    firstBaselineAnchor: UIKit.NSLayoutYAxisAnchor
    /**
     * A layout anchor representing the baseline for the bottommost line of text in the view.
     */
    lastBaselineAnchor: UIKit.NSLayoutYAxisAnchor
    /**
     * Returns the constraints impacting the layout of the view for a given axis.
     * @paramLabel for
     */
    constraintsAffectingLayout(_for: UIKit.NSLayoutConstraint.Axis): UIKit.NSLayoutConstraint[];
    /**
     * A Boolean value that determines whether the constraints impacting the layout of the view incompletely specify the location of the view.
     */
    hasAmbiguousLayout: Swift.Bool
    /**
     * Randomly changes the frame of a view with an ambiguous layout between the different valid values.
     */
    exerciseAmbiguityInLayout(): void;
    /**
     * The identifier that determines whether the view supports state restoration.
     */
    restorationIdentifier: Swift.String
    /**
     * Encodes state-related information for the view.
     * @paramLabel with
     */
    encodeRestorableState(_with: Foundation.NSCoder): void;
    /**
     * Decodes and restores state-related information for the view.
     * @paramLabel with
     */
    decodeRestorableState(_with: Foundation.NSCoder): void;
    /**
     * Returns a snapshot view based on the contents of the current view.
     * @paramLabel afterScreenUpdates
     */
    snapshotView(afterScreenUpdates: Swift.Bool): UIKit.UIView;
    /**
     * Returns a snapshot view based on the specified contents of the current view, with stretchable insets.
     * @paramLabel from
     * @paramLabel afterScreenUpdates
     * @paramLabel withCapInsets
     */
    resizableSnapshotView(from: CoreFoundation.CGRect, afterScreenUpdates: Swift.Bool, withCapInsets: UIKit.UIEdgeInsets): UIKit.UIView;
    /**
     * Renders a snapshot of the complete view hierarchy as visible onscreen into the current context.
     * @paramLabel in
     * @paramLabel afterScreenUpdates
     */
    drawHierarchy(_in: CoreFoundation.CGRect, afterScreenUpdates: Swift.Bool): Swift.Bool;
    /**
     * Marks the beginning of a begin/commit animation block.
     * @paramLabel _
     * @paramLabel context
     */
    static beginAnimations(param1: Swift.String, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Marks the end of a begin/commit animation block and schedules the animations for execution.
     */
    static commitAnimations(): void;
    /**
     * Sets the delegate for any animation messages.
     * @paramLabel _
     */
    static setAnimationDelegate(param1: any): void;
    /**
     * Sets the message to send to the animation delegate when the animation starts.
     * @paramLabel _
     */
    static setAnimationWillStart(param1: ObjectiveC.Selector): void;
    /**
     * Sets the message to send to the animation delegate when animation stops.
     * @paramLabel _
     */
    static setAnimationDidStop(param1: ObjectiveC.Selector): void;
    /**
     * Sets the duration (measured in seconds) of the animations in an animation block.
     * @paramLabel _
     */
    static setAnimationDuration(param1: Swift.Double): void;
    /**
     * Sets the amount of time (in seconds) to wait before animating property changes within an animation block.
     * @paramLabel _
     */
    static setAnimationDelay(param1: Swift.Double): void;
    /**
     * Sets the start time for the current animation block. 
     * @paramLabel _
     */
    static setAnimationStart(param1: Foundation.Date): void;
    /**
     * Sets the curve to use when animating property changes within an animation block.
     * @paramLabel _
     */
    static setAnimationCurve(param1: UIKit.UIView.AnimationCurve): void;
    /**
     * Sets the number of times animations within an animation block repeat. 
     * @paramLabel _
     */
    static setAnimationRepeatCount(param1: Swift.Float): void;
    /**
     * Sets whether the animations within an animation block automatically reverse themselves. 
     * @paramLabel _
     */
    static setAnimationRepeatAutoreverses(param1: Swift.Bool): void;
    /**
     * Sets whether the animation should begin playing from the current state.
     * @paramLabel _
     */
    static setAnimationBeginsFromCurrentState(param1: Swift.Bool): void;
    /**
     * Sets a transition to apply to a view during an animation block.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel cache
     */
    static setAnimationTransition(param1: UIKit.UIView.AnimationTransition, _for: UIKit.UIView, cache: Swift.Bool): void;
    /**
     * The user interface style adopted by the view and all of its subviews.
     */
    overrideUserInterfaceStyle: UIKit.UIUserInterfaceStyle
    minimumContentSizeCategory: UIKit.UIContentSizeCategory
    maximumContentSizeCategory: UIKit.UIContentSizeCategory
    appliedContentSizeCategoryLimitsDescription: Swift.String
    /**
     * Adds an interaction to the view.
     * @paramLabel _
     */
    addInteraction(param1: UIKit.UIInteraction): void;
    /**
     * Removes an interaction from the view.
     * @paramLabel _
     */
    removeInteraction(param1: UIKit.UIInteraction): void;
    /**
     * The array of interactions for the view.
     */
    interactions: UIKit.UIInteraction[]
    /**
     * A Boolean value indicating whether the view ignores an accessibility request to invert its colors.
     */
    accessibilityIgnoresInvertColors: Swift.Bool
    /**
     * Causes the view (or one of its embedded text fields) to resign the first responder status.
     * @paramLabel _
     */
    endEditing(param1: Swift.Bool): Swift.Bool;
    /**
     * A Boolean value that indicates whether to show the view in the large content viewer.
     */
    showsLargeContentViewer: Swift.Bool
    /**
     * A string that describes the view in the large content viewer.
     */
    largeContentTitle: Swift.String
    /**
     * An image that represents the view in the large content viewer. 
     */
    largeContentImage: UIKit.UIImage
    /**
     * A Boolean value that indicates whether the large content viewer scales the item’s image to a larger size.
     */
    scalesLargeContentImage: Swift.Bool
    /**
     * Insets to adjust the position of the view’s image so it appears centered in the large content viewer. 
     */
    largeContentImageInsets: UIKit.UIEdgeInsets
    /**
     * Returns a print formatter for the receiving view.
     */
    viewPrintFormatter(): UIKit.UIViewPrintFormatter;
    /**
     * Implemented to draw the view’s content for printing.
     * @paramLabel _
     * @paramLabel for
     */
    draw(param1: CoreFoundation.CGRect, _for: UIKit.UIViewPrintFormatter): void;
}