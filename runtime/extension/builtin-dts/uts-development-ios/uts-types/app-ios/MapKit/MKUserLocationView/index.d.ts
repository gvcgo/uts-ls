import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A configurable annotation that shows the user’s location using the default MapKit style.
 */
export class MKUserLocationView extends MapKit.MKAnnotationView{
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