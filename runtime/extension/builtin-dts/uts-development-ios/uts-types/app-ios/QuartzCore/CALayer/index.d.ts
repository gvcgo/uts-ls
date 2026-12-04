import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

/**
 * An object that manages image-based content and allows you to perform animations on that content.
 */
export class CALayer extends ObjectiveC.NSObject{
    /**
     * Initializes a layer with a remote client ID.
     */
    constructor();
    /**
     * Initializes a layer with a remote client ID.
     * @paramLabel layer
     */
    constructor(layer: any);
    /**
     * Returns a copy of the presentation layer object that represents the state of the layer as it currently appears onscreen.
     */
    presentation(): CALayer;
    /**
     * Returns the model layer object associated with the receiver, if any. 
     */
    model(): CALayer;
    /**
     * Specifies the default value associated with the specified key. 
     * @paramLabel forKey
     */
    static defaultValue(forKey: Swift.String): any;
    /**
     * Returns a Boolean indicating whether changes to the specified key require the layer to be redisplayed.
     * @paramLabel forKey
     */
    static needsDisplay(forKey: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean indicating whether the value of the specified key should be archived.
     * @paramLabel forKey
     */
    shouldArchiveValue(forKey: Swift.String): Swift.Bool;
    /**
     * The layer’s bounds rectangle. Animatable.
     */
    bounds: CoreFoundation.CGRect
    /**
     * The layer’s position in its superlayer’s coordinate space. Animatable.
     */
    position: CoreFoundation.CGPoint
    /**
     * The layer’s position on the z axis. Animatable.
     */
    zPosition: CoreGraphics.CGFloat
    /**
     * Defines the anchor point of the layer's bounds rectangle. Animatable.
     */
    anchorPoint: CoreFoundation.CGPoint
    /**
     * The anchor point for the layer’s position along the z axis. Animatable.
     */
    anchorPointZ: CoreGraphics.CGFloat
    /**
     * The transform applied to the layer’s contents. Animatable.
     */
    transform: QuartzCore.CATransform3D
    /**
     * Returns an affine version of the layer’s transform.
     */
    affineTransform(): CoreFoundation.CGAffineTransform;
    /**
     * Sets the layer’s transform to the specified affine transform.
     * @paramLabel _
     */
    setAffineTransform(param1: CoreFoundation.CGAffineTransform): void;
    /**
     * The layer’s frame rectangle.
     */
    frame: CoreFoundation.CGRect
    /**
     * A Boolean indicating whether the layer is displayed. Animatable.
     */
    isHidden: Swift.Bool
    /**
     * A Boolean indicating whether the layer displays its content when facing away from the viewer. Animatable.
     */
    isDoubleSided: Swift.Bool
    /**
     * A Boolean that indicates whether the geometry of the layer and its sublayers is flipped vertically.
     */
    isGeometryFlipped: Swift.Bool
    /**
     * Returns a Boolean indicating whether the layer content is implicitly flipped when rendered.
     */
    contentsAreFlipped(): Swift.Bool;
    /**
     * The superlayer of the layer.
     */
    superlayer: QuartzCore.CALayer
    /**
     * Detaches the layer from its parent layer.
     */
    removeFromSuperlayer(): void;
    /**
     * An array containing the layer’s sublayers.
     */
    sublayers: QuartzCore.CALayer[]
    /**
     * Appends the layer to the layer’s list of sublayers.
     * @paramLabel _
     */
    addSublayer(param1: QuartzCore.CALayer): void;
    /**
     * Inserts the specified sublayer above a different sublayer that already belongs to the receiver.
     * @paramLabel _
     * @paramLabel at
     */
    insertSublayer(param1: QuartzCore.CALayer, at: Swift.UInt32): void;
    /**
     * Inserts the specified sublayer above a different sublayer that already belongs to the receiver.
     * @paramLabel _
     * @paramLabel below
     */
    insertSublayer(param1: QuartzCore.CALayer, below: QuartzCore.CALayer): void;
    /**
     * Inserts the specified sublayer above a different sublayer that already belongs to the receiver.
     * @paramLabel _
     * @paramLabel above
     */
    insertSublayer(param1: QuartzCore.CALayer, above: QuartzCore.CALayer): void;
    /**
     * Replaces the specified sublayer with a different layer object.
     * @paramLabel _
     * @paramLabel with
     */
    replaceSublayer(param1: QuartzCore.CALayer, _with: QuartzCore.CALayer): void;
    /**
     * Specifies the transform to apply to sublayers when rendering. Animatable.
     */
    sublayerTransform: QuartzCore.CATransform3D
    /**
     * An optional layer whose alpha channel is used to mask the layer’s content.  
     */
    mask: QuartzCore.CALayer
    /**
     * A Boolean indicating whether sublayers are clipped to the layer’s bounds. Animatable.
     */
    masksToBounds: Swift.Bool
    /**
     * Converts the rectangle from the receiver’s coordinate system to the specified layer’s coordinate system.
     * @paramLabel _
     * @paramLabel from
     */
    convert(param1: CoreFoundation.CGPoint, from: QuartzCore.CALayer): CoreFoundation.CGPoint;
    /**
     * Converts the rectangle from the receiver’s coordinate system to the specified layer’s coordinate system.
     * @paramLabel _
     * @paramLabel to
     */
    convert(param1: CoreFoundation.CGPoint, to: QuartzCore.CALayer): CoreFoundation.CGPoint;
    /**
     * Converts the rectangle from the receiver’s coordinate system to the specified layer’s coordinate system.
     * @paramLabel _
     * @paramLabel from
     */
    convert(param1: CoreFoundation.CGRect, from: QuartzCore.CALayer): CoreFoundation.CGRect;
    /**
     * Converts the rectangle from the receiver’s coordinate system to the specified layer’s coordinate system.
     * @paramLabel _
     * @paramLabel to
     */
    convert(param1: CoreFoundation.CGRect, to: QuartzCore.CALayer): CoreFoundation.CGRect;
    /**
     * Converts the time interval from the receiver’s time space to the specified layer’s time space
     * @paramLabel _
     * @paramLabel from
     */
    convertTime(param1: Swift.Double, from: QuartzCore.CALayer): Swift.Double;
    /**
     * Converts the time interval from the receiver’s time space to the specified layer’s time space
     * @paramLabel _
     * @paramLabel to
     */
    convertTime(param1: Swift.Double, to: QuartzCore.CALayer): Swift.Double;
    /**
     * Returns the farthest descendant of the receiver in the layer hierarchy (including itself) that contains the specified point.
     * @paramLabel _
     */
    hitTest(param1: CoreFoundation.CGPoint): QuartzCore.CALayer;
    /**
     * Returns whether the receiver contains a specified point.
     * @paramLabel _
     */
    contains(param1: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * An object that provides the contents of the layer. Animatable.
     */
    contents: any
    /**
     * The rectangle, in the unit coordinate space, that defines the portion of the layer’s contents that should be used. Animatable.
     */
    contentsRect: CoreFoundation.CGRect
    /**
     * A constant that specifies how the layer's contents are positioned or scaled within its bounds.
     */
    contentsGravity: QuartzCore.CALayerContentsGravity
    /**
     * The scale factor applied to the layer.
     */
    contentsScale: CoreGraphics.CGFloat
    /**
     * The rectangle that defines how the layer contents are scaled if the layer’s contents are resized. Animatable.
     */
    contentsCenter: CoreFoundation.CGRect
    /**
     * A hint for the desired storage format of the layer contents.
     */
    contentsFormat: QuartzCore.CALayerContentsFormat
    /**
     * The filter used when reducing the size of the content.
     */
    minificationFilter: QuartzCore.CALayerContentsFilter
    /**
     * The filter used when increasing the size of the content.
     */
    magnificationFilter: QuartzCore.CALayerContentsFilter
    /**
     * The bias factor used by the minification filter to determine the levels of detail.
     */
    minificationFilterBias: Swift.Float
    /**
     * A Boolean value indicating whether the layer contains completely opaque content.
     */
    isOpaque: Swift.Bool
    /**
     * Reloads the content of this layer.
     */
    display(): void;
    /**
     * Marks the region within the specified rectangle as needing to be updated.
     */
    setNeedsDisplay(): void;
    /**
     * Marks the region within the specified rectangle as needing to be updated.
     * @paramLabel _
     */
    setNeedsDisplay(param1: CoreFoundation.CGRect): void;
    /**
     * Returns a Boolean indicating whether changes to the specified key require the layer to be redisplayed.
     */
    needsDisplay(): Swift.Bool;
    /**
     * Initiates the update process for a layer if it is currently marked as needing an update.
     */
    displayIfNeeded(): void;
    /**
     * A Boolean indicating whether the layer contents must be updated when its bounds rectangle changes.
     */
    needsDisplayOnBoundsChange: Swift.Bool
    /**
     * A Boolean indicating whether drawing commands are deferred and processed asynchronously in a background thread. 
     */
    drawsAsynchronously: Swift.Bool
    /**
     * Draws the layer’s content using the specified graphics context.
     * @paramLabel in
     */
    draw(_in: CoreGraphics.CGContext): void;
    /**
     * Renders the layer and its sublayers into the specified context.
     * @paramLabel in
     */
    render(_in: CoreGraphics.CGContext): void;
    /**
     * A bitmask defining how the edges of the receiver are rasterized.
     */
    edgeAntialiasingMask: QuartzCore.CAEdgeAntialiasingMask
    /**
     * A Boolean indicating whether the layer is allowed to perform edge antialiasing.
     */
    allowsEdgeAntialiasing: Swift.Bool
    /**
     * The background color of the receiver. Animatable.
     */
    backgroundColor: CoreGraphics.CGColor
    /**
     * The radius to use when drawing rounded corners for the layer’s background. Animatable. 
     */
    cornerRadius: CoreGraphics.CGFloat
    maskedCorners: QuartzCore.CACornerMask
    cornerCurve: QuartzCore.CALayerCornerCurve
    /**
     * @paramLabel _
     */
    static cornerCurveExpansionFactor(param1: QuartzCore.CALayerCornerCurve): CoreGraphics.CGFloat;
    /**
     * The width of the layer’s border. Animatable.
     */
    borderWidth: CoreGraphics.CGFloat
    /**
     * The color of the layer’s border. Animatable.
     */
    borderColor: CoreGraphics.CGColor
    /**
     * The opacity of the receiver. Animatable.
     */
    opacity: Swift.Float
    /**
     * A Boolean indicating whether the layer is allowed to composite itself as a group separate from its parent.
     */
    allowsGroupOpacity: Swift.Bool
    /**
     * A CoreImage filter used to composite the layer and the content behind it. Animatable.
     */
    compositingFilter: any
    /**
     * An array of Core Image filters to apply to the contents of the layer and its sublayers. Animatable.
     */
    filters: any[]
    /**
     * An array of Core Image filters to apply to the content immediately behind the layer. Animatable.
     */
    backgroundFilters: any[]
    /**
     * A Boolean that indicates whether the layer is rendered as a bitmap before compositing. Animatable
     */
    shouldRasterize: Swift.Bool
    /**
     * The scale at which to rasterize content, relative to the coordinate space of the layer. Animatable
     */
    rasterizationScale: CoreGraphics.CGFloat
    /**
     * The color of the layer’s shadow. Animatable.
     */
    shadowColor: CoreGraphics.CGColor
    /**
     * The opacity of the layer’s shadow. Animatable.
     */
    shadowOpacity: Swift.Float
    /**
     * The offset (in points) of the layer’s shadow. Animatable.
     */
    shadowOffset: CoreFoundation.CGSize
    /**
     * The blur radius (in points) used to render the layer’s shadow. Animatable.
     */
    shadowRadius: CoreGraphics.CGFloat
    /**
     * The shape of the layer’s shadow. Animatable.
     */
    shadowPath: CoreGraphics.CGPath
    /**
     * Returns the preferred size of the layer in the coordinate space of its superlayer.
     */
    preferredFrameSize(): CoreFoundation.CGSize;
    /**
     * Invalidates the layer’s layout and marks it as needing an update.
     */
    setNeedsLayout(): void;
    /**
     * Returns a Boolean indicating whether the layer has been marked as needing a layout update.
     */
    needsLayout(): Swift.Bool;
    /**
     * Recalculate the receiver’s layout, if required. 
     */
    layoutIfNeeded(): void;
    /**
     * Tells the layer to update its layout.
     */
    layoutSublayers(): void;
    /**
     * Returns the default action for the current class. 
     * @paramLabel forKey
     */
    static defaultAction(forKey: Swift.String): QuartzCore.CAAction;
    /**
     * Returns the action object assigned to the specified key.
     * @paramLabel forKey
     */
    action(forKey: Swift.String): QuartzCore.CAAction;
    /**
     * A dictionary containing layer actions.
     */
    actions: 
    /**
     * Add the specified animation object to the layer’s render tree.
     * @paramLabel _
     * @paramLabel forKey
     */
    add(param1: QuartzCore.CAAnimation, forKey: Swift.String): void;
    /**
     * Remove all animations attached to the layer.
     */
    removeAllAnimations(): void;
    /**
     * Remove the animation object with the specified key.
     * @paramLabel forKey
     */
    removeAnimation(forKey: Swift.String): void;
    /**
     * Returns an array of strings that identify the animations currently attached to the layer.
     */
    animationKeys(): Swift.String[];
    /**
     * Returns the animation object with the specified identifier.
     * @paramLabel forKey
     */
    animation(forKey: Swift.String): QuartzCore.CAAnimation;
    /**
     * The name of the receiver.
     */
    name: Swift.String
    /**
     * The layer’s delegate object.
     */
    delegate: QuartzCore.CALayerDelegate
    /**
     * An optional dictionary used to store property values that aren't explicitly defined by the layer.
     */
    style: 
    /**
     * Initiates a scroll in the layer’s closest ancestor scroll layer so that the specified point lies at the origin of the scroll layer.
     * @paramLabel _
     */
    scroll(param1: CoreFoundation.CGPoint): void;
    /**
     * Initiates a scroll in the layer’s closest ancestor scroll layer so that the specified rectangle becomes visible.
     * @paramLabel _
     */
    scrollRectToVisible(param1: CoreFoundation.CGRect): void;
    /**
     * The visible region of the layer in its own coordinate space.
     */
    visibleRect: CoreFoundation.CGRect
}