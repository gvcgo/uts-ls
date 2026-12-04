export * from "./CameraZoomRange"
export * from "./CameraBoundary"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * An embeddable map interface, similar to the one that the Maps app provides.
 */
export class MKMapView extends UIKit.UIView{
    /**
     * The receiver’s delegate.
     */
    delegate: MapKit.MKMapViewDelegate
    /**
     * The type of data displayed by the map view.
     */
    mapType: MapKit.MKMapType
    /**
     * The characteristics of the map view, including the map type and features the map displays.
     */
    preferredConfiguration: MapKit.MKMapConfiguration
    /**
     * The property that describes which selectable features the map responds to.
     */
    selectableMapFeatures: MapKit.MKMapFeatureOptions
    /**
     * The area currently displayed by the map view.
     */
    region: MapKit.MKCoordinateRegion
    /**
     * Changes the currently visible region and optionally animates the change.
     * @paramLabel _
     * @paramLabel animated
     */
    setRegion(param1: MapKit.MKCoordinateRegion, animated: Swift.Bool): void;
    /**
     * The map coordinate at the center of the map view.
     */
    centerCoordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * Changes the center coordinate of the map and optionally animates the change.
     * @paramLabel _
     * @paramLabel animated
     */
    setCenter(param1: CoreLocation.CLLocationCoordinate2D, animated: Swift.Bool): void;
    /**
     * Adjusts the aspect ratio of the specified region to ensure that it fits in the map view’s frame.  
     * @paramLabel _
     */
    regionThatFits(param1: MapKit.MKCoordinateRegion): MapKit.MKCoordinateRegion;
    /**
     * The area currently displayed by the map view.
     */
    visibleMapRect: MapKit.MKMapRect
    /**
     * Changes the currently visible portion of the map, allowing you to specify additional space around the edges.
     * @paramLabel _
     * @paramLabel animated
     */
    setVisibleMapRect(param1: MapKit.MKMapRect, animated: Swift.Bool): void;
    /**
     * Returns a centered, inset map rectangle with the same aspect ratio as the map view's frame.
     * @paramLabel _
     */
    mapRectThatFits(param1: MapKit.MKMapRect): MapKit.MKMapRect;
    /**
     * Changes the currently visible portion of the map, allowing you to specify additional space around the edges.
     * @paramLabel _
     * @paramLabel edgePadding
     * @paramLabel animated
     */
    setVisibleMapRect(param1: MapKit.MKMapRect, edgePadding: UIKit.UIEdgeInsets, animated: Swift.Bool): void;
    /**
     * Returns a centered, inset map rectangle with the same aspect ratio as the map view's frame.
     * @paramLabel _
     * @paramLabel edgePadding
     */
    mapRectThatFits(param1: MapKit.MKMapRect, edgePadding: UIKit.UIEdgeInsets): MapKit.MKMapRect;
    /**
     * The camera used for determining the appearance of the map. 
     */
    camera: MapKit.MKMapCamera
    /**
     * Changes the camera used for determining the map’s viewing parameters and optionally animates the change. 
     * @paramLabel _
     * @paramLabel animated
     */
    setCamera(param1: MapKit.MKMapCamera, animated: Swift.Bool): void;
    /**
     * The zoom range applied to this map view.
     */
    cameraZoomRange: MapKit.MKMapView.CameraZoomRange
    /**
     * Set the camera zoom range for the map view, specifying whether to use animation.
     * @paramLabel _
     * @paramLabel animated
     */
    setCameraZoomRange(param1: MapKit.MKMapView.CameraZoomRange, animated: Swift.Bool): void;
    /**
     * The boundary of the area within which this map view's center must remain.
     */
    cameraBoundary: MapKit.MKMapView.CameraBoundary
    /**
     * Set the camera boundary for the map view, specifying whether to use animation.
     * @paramLabel _
     * @paramLabel animated
     */
    setCameraBoundary(param1: MapKit.MKMapView.CameraBoundary, animated: Swift.Bool): void;
    /**
     * Converts a rectangle in the specified view’s coordinate system to a map region.
     * @paramLabel _
     * @paramLabel toPointTo
     */
    convert(param1: CoreLocation.CLLocationCoordinate2D, toPointTo: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * Converts a rectangle in the specified view’s coordinate system to a map region.
     * @paramLabel _
     * @paramLabel toCoordinateFrom
     */
    convert(param1: CoreFoundation.CGPoint, toCoordinateFrom: UIKit.UIView): CoreLocation.CLLocationCoordinate2D;
    /**
     * Converts a rectangle in the specified view’s coordinate system to a map region.
     * @paramLabel _
     * @paramLabel toRectTo
     */
    convert(param1: MapKit.MKCoordinateRegion, toRectTo: UIKit.UIView): CoreFoundation.CGRect;
    /**
     * Converts a rectangle in the specified view’s coordinate system to a map region.
     * @paramLabel _
     * @paramLabel toRegionFrom
     */
    convert(param1: CoreFoundation.CGRect, toRegionFrom: UIKit.UIView): MapKit.MKCoordinateRegion;
    /**
     * A Boolean value that determines whether the user may use pinch gestures to zoom in and out of the map.
     */
    isZoomEnabled: Swift.Bool
    /**
     * A Boolean value that determines whether the user may scroll around the map.
     */
    isScrollEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether the map camera’s heading information is used.
     */
    isRotateEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether the map camera’s pitch information is used.
     */
    isPitchEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the map displays a compass control. 
     */
    showsCompass: Swift.Bool
    /**
     * A Boolean value that indicates whether the map shows scale information.
     */
    showsScale: Swift.Bool
    /**
     * The filter used to determine the points of interest shown on the map.
     */
    pointOfInterestFilter: MapKit.MKPointOfInterestFilter
    /**
     * A Boolean value that indicates whether the map displays point-of-interest information.
     */
    showsPointsOfInterest: Swift.Bool
    /**
     * A Boolean value that indicates whether the map displays extruded building information on supported map types.
     */
    showsBuildings: Swift.Bool
    /**
     * A Boolean value that indicates whether the map displays traffic information.
     */
    showsTraffic: Swift.Bool
    /**
     * A Boolean value indicating whether the map should try to display the user’s location. 
     */
    showsUserLocation: Swift.Bool
    /**
     * The annotation object representing the user’s current location. 
     */
    userLocation: MapKit.MKUserLocation
    /**
     * The mode used to track the user location.
     */
    userTrackingMode: MapKit.MKUserTrackingMode
    /**
     * Sets the mode used to track the user location with optional animation.
     * @paramLabel _
     * @paramLabel animated
     */
    setUserTrackingMode(param1: MapKit.MKUserTrackingMode, animated: Swift.Bool): void;
    /**
     * A Boolean value that indicates whether the device’s current location is visible in the map view.
     */
    isUserLocationVisible: Swift.Bool
    /**
     * Adds the specified annotation to the map view. 
     * @paramLabel _
     */
    addAnnotation(param1: MapKit.MKAnnotation): void;
    /**
     * Adds an array of annotation objects to the map view.
     * @paramLabel _
     */
    addAnnotations(param1: MapKit.MKAnnotation[]): void;
    /**
     * Removes the specified annotation object from the map view.  
     * @paramLabel _
     */
    removeAnnotation(param1: MapKit.MKAnnotation): void;
    /**
     * Removes an array of annotation objects from the map view.
     * @paramLabel _
     */
    removeAnnotations(param1: MapKit.MKAnnotation[]): void;
    /**
     * The complete list of annotations associated with the receiver. 
     */
    annotations: MapKit.MKAnnotation[]
    /**
     * Returns the annotation objects located in the specified map rectangle.
     * @paramLabel in
     */
    annotations(_in: MapKit.MKMapRect): Swift.Set<Swift.AnyHashable>;
    /**
     * Returns the view associated with the overlay object if any.
     * @paramLabel for
     */
    view(_for: MapKit.MKAnnotation): MapKit.MKAnnotationView;
    /**
     * Returns a reusable annotation view located by its identifier.
     * @paramLabel withIdentifier
     */
    dequeueReusableAnnotationView(withIdentifier: Swift.String): MapKit.MKAnnotationView;
    /**
     * Returns a reusable annotation view located by its identifier.
     * @paramLabel withIdentifier
     * @paramLabel for
     */
    dequeueReusableAnnotationView(withIdentifier: Swift.String, _for: MapKit.MKAnnotation): MapKit.MKAnnotationView;
    /**
     * Registers an annotation view class that the map can create automatically.  
     * @paramLabel _
     * @paramLabel forAnnotationViewWithReuseIdentifier
     */
    register(param1: Swift.AnyObject.Type, forAnnotationViewWithReuseIdentifier: Swift.String): void;
    /**
     * Selects the specified annotation and displays a callout view for it.
     * @paramLabel _
     * @paramLabel animated
     */
    selectAnnotation(param1: MapKit.MKAnnotation, animated: Swift.Bool): void;
    /**
     * Deselects the specified annotation and hides its callout view.
     * @paramLabel _
     * @paramLabel animated
     */
    deselectAnnotation(param1: MapKit.MKAnnotation, animated: Swift.Bool): void;
    /**
     * The annotations that are currently selected.
     */
    selectedAnnotations: MapKit.MKAnnotation[]
    /**
     * The visible rectangle where annotation views are currently being displayed. 
     */
    annotationVisibleRect: CoreFoundation.CGRect
    /**
     * Sets the visible region so that the map displays the specified annotations. 
     * @paramLabel _
     * @paramLabel animated
     */
    showAnnotations(param1: MapKit.MKAnnotation[], animated: Swift.Bool): void;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
    /**
     * Adds a single overlay object to the map.
     * @paramLabel _
     * @paramLabel level
     */
    addOverlay(param1: MapKit.MKOverlay, level: MapKit.MKOverlayLevel): void;
    /**
     * Adds an array of overlay objects to the map.
     * @paramLabel _
     * @paramLabel level
     */
    addOverlays(param1: MapKit.MKOverlay[], level: MapKit.MKOverlayLevel): void;
    /**
     * Removes a single overlay object from the map.
     * @paramLabel _
     */
    removeOverlay(param1: MapKit.MKOverlay): void;
    /**
     * Removes one or more overlay objects from the map.
     * @paramLabel _
     */
    removeOverlays(param1: MapKit.MKOverlay[]): void;
    /**
     * Inserts one overlay object below another.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel level
     */
    insertOverlay(param1: MapKit.MKOverlay, at: Swift.Int, level: MapKit.MKOverlayLevel): void;
    /**
     * Inserts one overlay object below another.
     * @paramLabel _
     * @paramLabel above
     */
    insertOverlay(param1: MapKit.MKOverlay, above: MapKit.MKOverlay): void;
    /**
     * Inserts one overlay object below another.
     * @paramLabel _
     * @paramLabel below
     */
    insertOverlay(param1: MapKit.MKOverlay, below: MapKit.MKOverlay): void;
    /**
     * Exchanges the position of two overlay objects.
     * @paramLabel _
     * @paramLabel with
     */
    exchangeOverlay(param1: MapKit.MKOverlay, _with: MapKit.MKOverlay): void;
    /**
     * The overlay objects currently associated with the map view.
     */
    overlays: MapKit.MKOverlay[]
    /**
     * The overlay objects in the specified level of the map.
     * @paramLabel in
     */
    overlays(_in: MapKit.MKOverlayLevel): MapKit.MKOverlay[];
    /**
     * Returns the renderer object used to draw the contents of the specified overlay object.
     * @paramLabel for
     */
    renderer(_for: MapKit.MKOverlay): MapKit.MKOverlayRenderer;
    /**
     * Returns the view associated with the overlay object if any.
     * @paramLabel for
     */
    view(_for: MapKit.MKOverlay): MapKit.MKOverlayView;
    /**
     * Adds a single overlay object to the map.
     * @paramLabel _
     */
    addOverlay(param1: MapKit.MKOverlay): void;
    /**
     * Adds an array of overlay objects to the map.
     * @paramLabel _
     */
    addOverlays(param1: MapKit.MKOverlay[]): void;
    /**
     * Inserts one overlay object below another.
     * @paramLabel _
     * @paramLabel at
     */
    insertOverlay(param1: MapKit.MKOverlay, at: Swift.Int): void;
    /**
     * Exchanges the position of two overlay objects.
     * @paramLabel at
     * @paramLabel withOverlayAt
     */
    exchangeOverlay(at: Swift.Int, withOverlayAt: Swift.Int): void;
}