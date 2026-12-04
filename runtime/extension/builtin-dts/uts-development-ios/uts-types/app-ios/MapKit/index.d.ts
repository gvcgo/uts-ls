export * from "./MKUserTrackingMode"
export * from "./MKUserTrackingButton"
export * from "./MKUserTrackingBarButtonItem"
export * from "./MKUserLocationView"
export * from "./MKUserLocation"
export * from "./MKTileOverlayRenderer"
export * from "./MKTileOverlayPath"
export * from "./MKTileOverlay"
export * from "./MKStandardMapConfiguration"
export * from "./MKShape"
export * from "./MKScaleView"
export * from "./MKRoute"
export * from "./MKPolylineView"
export * from "./MKPolylineRenderer"
export * from "./MKPolyline"
export * from "./MKPolygonView"
export * from "./MKPolygonRenderer"
export * from "./MKPolygon"
export * from "./MKPointOfInterestFilter"
export * from "./MKPointOfInterestCategory"
export * from "./MKPointAnnotation"
export * from "./MKPlacemark"
export * from "./MKPinAnnotationView"
export * from "./MKPinAnnotationColor"
export * from "./MKOverlayView"
export * from "./MKOverlayRenderer"
export * from "./MKOverlayPathView"
export * from "./MKOverlayPathRenderer"
export * from "./MKOverlayLevel"
export * from "./MKOverlay"
export * from "./MKMultiPolylineRenderer"
export * from "./MKMultiPolyline"
export * from "./MKMultiPolygonRenderer"
export * from "./MKMultiPolygon"
export * from "./MKMultiPoint"
export * from "./MKMarkerAnnotationView"
export * from "./MKMapViewDelegate"
export * from "./MKMapView"
export * from "./MKMapType"
export * from "./MKMapSnapshotter"
export * from "./MKMapSize"
export * from "./MKMapRect"
export * from "./MKMapPoint"
export * from "./MKMapItemRequest"
export * from "./MKMapItem"
export * from "./MKMapFeatureOptions"
export * from "./MKMapFeatureAnnotation"
export * from "./MKMapConfiguration"
export * from "./MKMapCamera"
export * from "./MKLookAroundViewControllerDelegate"
export * from "./MKLookAroundViewController"
export * from "./MKLookAroundSnapshotter"
export * from "./MKLookAroundSceneRequest"
export * from "./MKLookAroundScene"
export * from "./MKLookAroundBadgePosition"
export * from "./MKLocalSearchCompletion"
export * from "./MKLocalSearchCompleterDelegate"
export * from "./MKLocalSearchCompleter"
export * from "./MKLocalSearch"
export * from "./MKLocalPointsOfInterestRequest"
export * from "./MKImageryMapConfiguration"
export * from "./MKIconStyle"
export * from "./MKHybridMapConfiguration"
export * from "./MKGradientPolylineRenderer"
export * from "./MKGeodesicPolyline"
export * from "./MKGeoJSONObject"
export * from "./MKGeoJSONFeature"
export * from "./MKGeoJSONDecoder"
export * from "./MKFeatureVisibility"
export * from "./MKFeatureDisplayPriority"
export * from "./MKError"
export * from "./MKDistanceFormatter"
export * from "./MKDirectionsTransportType"
export * from "./MKDirections"
export * from "./MKCoordinateSpan"
export * from "./MKCoordinateRegion"
export * from "./MKCompassButton"
export * from "./MKClusterAnnotation"
export * from "./MKCircleView"
export * from "./MKCircleRenderer"
export * from "./MKCircle"
export * from "./MKAnnotationViewZPriority"
export * from "./MKAnnotationView"
export * from "./MKAnnotation"

import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as MapKit from 'MapKit';
import * as Swift from 'Swift';

export var MKErrorDomain: Swift.String
export var MKLaunchOptionsCameraKey: Swift.String
export var MKLaunchOptionsDirectionsModeDefault: Swift.String
export var MKLaunchOptionsDirectionsModeDriving: Swift.String
export var MKLaunchOptionsDirectionsModeKey: Swift.String
export var MKLaunchOptionsDirectionsModeTransit: Swift.String
export var MKLaunchOptionsDirectionsModeWalking: Swift.String
export var MKLaunchOptionsMapCenterKey: Swift.String
export var MKLaunchOptionsMapSpanKey: Swift.String
export var MKLaunchOptionsMapTypeKey: Swift.String
export var MKLaunchOptionsShowsTrafficKey: Swift.String
export var MKMapCameraZoomDefault: Swift.Double
export var MKMapItemTypeIdentifier: Swift.String
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MKMapPointEqualToPoint(param1: MapKit.MKMapPoint, param2: MapKit.MKMapPoint): Swift.Bool;
/**
 * @paramLabel _
 */
export function MKMapPointsPerMeterAtLatitude(param1: Swift.Double): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function MKMapRectDivide(param1: MapKit.MKMapRect, param2: Swift.UnsafeMutablePointer<MapKit.MKMapRect>, param3: Swift.UnsafeMutablePointer<MapKit.MKMapRect>, param4: Swift.Double, param5: CoreFoundation.CGRectEdge): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MKMapRectEqualToRect(param1: MapKit.MKMapRect, param2: MapKit.MKMapRect): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function MKMapSizeEqualToSize(param1: MapKit.MKMapSize, param2: MapKit.MKMapSize): Swift.Bool;
export var MKMapViewDefaultAnnotationViewReuseIdentifier: Swift.String
export var MKMapViewDefaultClusterAnnotationViewReuseIdentifier: Swift.String
/**
 * @paramLabel _
 */
export function MKMetersPerMapPointAtLatitude(param1: Swift.Double): Swift.Double;
/**
 * @paramLabel _
 */
export function MKRoadWidthAtZoomScale(param1: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
/**
 * @paramLabel _
 */
export function MKStringFromMapPoint(param1: MapKit.MKMapPoint): Swift.String;
/**
 * @paramLabel _
 */
export function MKStringFromMapRect(param1: MapKit.MKMapRect): Swift.String;
/**
 * @paramLabel _
 */
export function MKStringFromMapSize(param1: MapKit.MKMapSize): Swift.String;