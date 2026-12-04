import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as MapKit from 'MapKit';

/**
 * A specialized button that allows the user to toggle if the map tracks to the heading the user is facing. 
 */
export class MKUserTrackingButton extends UIKit.UIView{
    /**
     * Initializes the button with the map view that it should control. 
     * @paramLabel mapView
     */
    constructor(mapView: MapKit.MKMapView);
    /**
     * The map view associated with the button.
     */
    mapView: MapKit.MKMapView
    /**
     * Initializes the button with the map view that it should control. 
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Initializes the button with the map view that it should control. 
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes the button with the map view that it should control. 
     */
    constructor();
}