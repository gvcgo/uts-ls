export * from "./Alignment"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as MapKit from 'MapKit';

/**
 * A specialized view that displays the current scale information for its associated map.
 */
export class MKScaleView extends UIKit.UIView{
    /**
     * Creates a scale view and associates it with the specified map view.
     * @paramLabel mapView
     */
    constructor(mapView: MapKit.MKMapView);
    /**
     * The map view that provides the scale information to the scale view.
     */
    mapView: MapKit.MKMapView
    /**
     * The visibility of the scale view.
     */
    scaleVisibility: MapKit.MKFeatureVisibility
    /**
     * The alignment of the distance information in the scale view.
     */
    legendAlignment: MapKit.MKScaleView.Alignment
    /**
     * Creates a scale view and associates it with the specified map view.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a scale view and associates it with the specified map view.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a scale view and associates it with the specified map view.
     */
    constructor();
}