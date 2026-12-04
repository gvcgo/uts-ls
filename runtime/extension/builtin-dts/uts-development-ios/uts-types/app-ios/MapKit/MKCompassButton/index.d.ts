import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as MapKit from 'MapKit';

/**
 * A specialized view that displays the current compass heading for its associated map.
 */
export class MKCompassButton extends UIKit.UIView{
    /**
     * Creates a compass button and associates it with the specified map view.
     * @paramLabel mapView
     */
    constructor(mapView: MapKit.MKMapView);
    /**
     * The map view that provides the heading information for the compass button. 
     */
    mapView: MapKit.MKMapView
    /**
     * The visibility of the compass button.
     */
    compassVisibility: MapKit.MKFeatureVisibility
    /**
     * Creates a compass button and associates it with the specified map view.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a compass button and associates it with the specified map view.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a compass button and associates it with the specified map view.
     */
    constructor();
}