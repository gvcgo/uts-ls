import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as MapKit from 'MapKit';

/**
 * Provides the visual representation for an 
 annotation object.   
 */
export class MKPolygonView extends MapKit.MKOverlayPathView{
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