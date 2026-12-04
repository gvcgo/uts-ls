import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as MapKit from 'MapKit';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An annotation view that displays a pin image on the map.  
 */
export class MKPinAnnotationView extends MapKit.MKAnnotationView{
    /**
     * Returns the standard color for red pins.
     */
    static redPinColor(): UIKit.UIColor;
    /**
     * Returns the standard color for green pins.
     */
    static greenPinColor(): UIKit.UIColor;
    /**
     * Returns the standard color for purple pins.
     */
    static purplePinColor(): UIKit.UIColor;
    /**
     * The color of the pin head.
     */
    pinTintColor: UIKit.UIColor
    /**
     * A Boolean value indicating whether the annotation view is animated onto the screen.
     */
    animatesDrop: Swift.Bool
    /**
     * The color of the pin head.
     */
    pinColor: MapKit.MKPinAnnotationColor
    /**
     * @paramLabel annotation
     * @paramLabel reuseIdentifier
     */
    constructor(annotation: MapKit.MKAnnotation, reuseIdentifier: Swift.String);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    constructor();
}