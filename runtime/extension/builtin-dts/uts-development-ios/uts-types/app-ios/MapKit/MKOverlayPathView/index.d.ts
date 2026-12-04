import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as MapKit from 'MapKit';

/**
 * Represents a generic overlay that draws its contents using a 
 data type.  
 */
export class MKOverlayPathView extends MapKit.MKOverlayView{
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}