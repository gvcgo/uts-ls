export * from "./CollisionMode"
export * from "./DragState"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * The visual representation of one of your annotation objects.  
 */
export class MKAnnotationView extends UIKit.UIView{
    /**
     * Creates an annotation view using data from the specified unarchiver.
     * @paramLabel annotation
     * @paramLabel reuseIdentifier
     */
    constructor(annotation: MapKit.MKAnnotation, reuseIdentifier: Swift.String);
    /**
     * Creates an annotation view using data from the specified unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The string that identifies that this annotation view is reusable. 
     */
    reuseIdentifier: Swift.String
    /**
     * Called when the view is removed from the reuse queue. 
     */
    prepareForReuse(): void;
    /**
     * Notifies the annotation view that it is about to be displayed on the map.
     */
    prepareForDisplay(): void;
    /**
     * The annotation object currently associated with the view.
     */
    annotation: MapKit.MKAnnotation
    /**
     * The image to be displayed by the annotation view.
     */
    image: UIKit.UIImage
    /**
     * The offset (in points) at which to display the view. 
     */
    centerOffset: CoreFoundation.CGPoint
    /**
     * The offset (in points) at which to place the callout bubble.
     */
    calloutOffset: CoreFoundation.CGPoint
    /**
     * A Boolean value indicating whether the annotation is enabled. 
     */
    isEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether the annotation view is highlighted. 
     */
    isHighlighted: Swift.Bool
    /**
     * A Boolean value indicating whether the annotation view is currently selected. 
     */
    isSelected: Swift.Bool
    /**
     * Sets the selection state of the annotation view.  
     * @paramLabel _
     * @paramLabel animated
     */
    setSelected(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * A Boolean value indicating whether the annotation view is able to display extra information in a callout bubble.
     */
    canShowCallout: Swift.Bool
    /**
     * The view to display on the left side of the standard callout bubble. 
     */
    leftCalloutAccessoryView: UIKit.UIView
    /**
     * The view to display on the right side of the standard callout bubble.
     */
    rightCalloutAccessoryView: UIKit.UIView
    /**
     * The detail accessory view to be used in the standard callout.
     */
    detailCalloutAccessoryView: UIKit.UIView
    /**
     * A Boolean indicating whether the annotation view is draggable.
     */
    isDraggable: Swift.Bool
    /**
     * The current drag state of the annotation view.
     */
    dragState: MapKit.MKAnnotationView.DragState
    /**
     * Sets the current drag state for the annotation view.
     * @paramLabel _
     * @paramLabel animated
     */
    setDragState(param1: MapKit.MKAnnotationView.DragState, animated: Swift.Bool): void;
    /**
     * An identifier that determines whether the annotation view participates in clustering.
     */
    clusteringIdentifier: Swift.String
    /**
     * The clustering annotation view currently standing in for this annotation view.
     */
    cluster: MapKit.MKAnnotationView
    /**
     * The display priority of this annotation view.
     */
    displayPriority: MapKit.MKFeatureDisplayPriority
    /**
     * The relative importance of this annotation view when unselected with respect to its ordering along the z axis.
     */
    zPriority: MapKit.MKAnnotationViewZPriority
    /**
     * The relative importance of this annotation view when selected with respect to its ordering along the z axis.
     */
    selectedZPriority: MapKit.MKAnnotationViewZPriority
    /**
     * The collision mode to use when interpreting the collision frame rectangle.
     */
    collisionMode: MapKit.MKAnnotationView.CollisionMode
    /**
     * Creates an annotation view using data from the specified unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates an annotation view using data from the specified unarchiver.
     */
    constructor();
}