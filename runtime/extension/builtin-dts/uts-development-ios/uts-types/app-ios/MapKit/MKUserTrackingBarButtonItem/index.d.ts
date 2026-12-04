import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as MapKit from 'MapKit';

/**
 * A specialized bar button item that allows the user to toggle if the map tracks to the heading the user is facing.
 */
export class MKUserTrackingBarButtonItem extends UIKit.UIBarButtonItem{
    /**
     * Initializes a newly created bar button item with the specified map view.
     * @paramLabel mapView
     */
    constructor(mapView: MapKit.MKMapView);
    /**
     * The map view associated with this bar button item.
     */
    mapView: MapKit.MKMapView
    /**
     * Initializes a newly created bar button item with the specified map view.
     */
    constructor();
    /**
     * Initializes a newly created bar button item with the specified map view.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a newly created bar button item with the specified map view.
     * @paramLabel image
     * @paramLabel style
     * @paramLabel target
     * @paramLabel action
     */
    constructor(image: UIKit.UIImage, style: UIKit.UIBarButtonItem.Style, target: any, action: ObjectiveC.Selector);
    /**
     * Initializes a newly created bar button item with the specified map view.
     * @paramLabel image
     * @paramLabel landscapeImagePhone
     * @paramLabel style
     * @paramLabel target
     * @paramLabel action
     */
    constructor(image: UIKit.UIImage, landscapeImagePhone: UIKit.UIImage, style: UIKit.UIBarButtonItem.Style, target: any, action: ObjectiveC.Selector);
    /**
     * Initializes a newly created bar button item with the specified map view.
     * @paramLabel title
     * @paramLabel style
     * @paramLabel target
     * @paramLabel action
     */
    constructor(title: Swift.String, style: UIKit.UIBarButtonItem.Style, target: any, action: ObjectiveC.Selector);
    /**
     * Initializes a newly created bar button item with the specified map view.
     * @paramLabel barButtonSystemItem
     * @paramLabel target
     * @paramLabel action
     */
    constructor(barButtonSystemItem: UIKit.UIBarButtonItem.SystemItem, target: any, action: ObjectiveC.Selector);
    /**
     * Initializes a newly created bar button item with the specified map view.
     * @paramLabel customView
     */
    constructor(customView: UIKit.UIView);
}