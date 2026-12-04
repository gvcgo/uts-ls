import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * Optional methods that you use to receive map-related update messages. 
 */
export interface MKMapViewDelegate<MKMapViewDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel regionWillChangeAnimated
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, regionWillChangeAnimated: Swift.Bool): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel regionDidChangeAnimated
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, regionDidChangeAnimated: Swift.Bool): void;
    /**
     * Tells the delegate that the map view's visible region changed.
     * @paramLabel _
     */
    mapViewDidChangeVisibleRegion<MKMapViewDelegate>(param1: MapKit.MKMapView): void;
    /**
     * Tells the delegate that the specified map view is about to retrieve some map data.
     * @paramLabel _
     */
    mapViewWillStartLoadingMap<MKMapViewDelegate>(param1: MapKit.MKMapView): void;
    /**
     * Tells the delegate that the specified map view successfully loaded the needed map data. 
     * @paramLabel _
     */
    mapViewDidFinishLoadingMap<MKMapViewDelegate>(param1: MapKit.MKMapView): void;
    /**
     * Tells the delegate that the specified view was unable to load the map data.
     * @paramLabel _
     * @paramLabel withError
     */
    mapViewDidFailLoadingMap<MKMapViewDelegate>(param1: MapKit.MKMapView, withError: Error): void;
    /**
     * Tells the delegate that the map view is about to start rendering some of its tiles.
     * @paramLabel _
     */
    mapViewWillStartRenderingMap<MKMapViewDelegate>(param1: MapKit.MKMapView): void;
    /**
     * Tells the delegate that the map view has finished rendering all visible tiles.
     * @paramLabel _
     * @paramLabel fullyRendered
     */
    mapViewDidFinishRenderingMap<MKMapViewDelegate>(param1: MapKit.MKMapView, fullyRendered: Swift.Bool): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel viewFor
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, viewFor: MapKit.MKAnnotation): MapKit.MKAnnotationView;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel didAdd
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, didAdd: MapKit.MKAnnotationView[]): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel annotationView
     * @paramLabel calloutAccessoryControlTapped
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, annotationView: MapKit.MKAnnotationView, calloutAccessoryControlTapped: UIKit.UIControl): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel didSelect
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, didSelect: MapKit.MKAnnotationView): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel didDeselect
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, didDeselect: MapKit.MKAnnotationView): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel didSelect
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, didSelect: MapKit.MKAnnotation): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel didDeselect
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, didDeselect: MapKit.MKAnnotation): void;
    /**
     * Tells the delegate that the map view will start tracking the user’s position.
     * @paramLabel _
     */
    mapViewWillStartLocatingUser<MKMapViewDelegate>(param1: MapKit.MKMapView): void;
    /**
     * Tells the delegate that the map view stopped tracking the user’s location.
     * @paramLabel _
     */
    mapViewDidStopLocatingUser<MKMapViewDelegate>(param1: MapKit.MKMapView): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, didUpdate: MapKit.MKUserLocation): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel didFailToLocateUserWithError
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, didFailToLocateUserWithError: Error): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel annotationView
     * @paramLabel didChange
     * @paramLabel fromOldState
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, annotationView: MapKit.MKAnnotationView, didChange: MapKit.MKAnnotationView.DragState, fromOldState: MapKit.MKAnnotationView.DragState): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel didChange
     * @paramLabel animated
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, didChange: MapKit.MKUserTrackingMode, animated: Swift.Bool): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel rendererFor
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, rendererFor: MapKit.MKOverlay): MapKit.MKOverlayRenderer;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel didAdd
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, didAdd: MapKit.MKOverlayRenderer[]): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel viewFor
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, viewFor: MapKit.MKOverlay): MapKit.MKOverlayView;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel didAddOverlayViews
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, didAddOverlayViews: any[]): void;
    /**
     * Tells the delegate that one or more overlay views were added to the map.
     * @paramLabel _
     * @paramLabel clusterAnnotationForMemberAnnotations
     */
    mapView<MKMapViewDelegate>(param1: MapKit.MKMapView, clusterAnnotationForMemberAnnotations: MapKit.MKAnnotation[]): MapKit.MKClusterAnnotation;
}