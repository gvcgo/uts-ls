import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as MapKit from 'MapKit';
import * as UIKit from 'UIKit';

/**
 * A visual representation of any polyline overlay object with a gradient.
 */
export class MKGradientPolylineRenderer extends MapKit.MKPolylineRenderer{
    /**
     * An array that represents the gradient’s color transition points.
     */
    colors: UIKit.UIColor[]
    /**
     * @paramLabel polyline
     */
    constructor(polyline: MapKit.MKPolyline);
    /**
     * @paramLabel overlay
     */
    constructor(overlay: MapKit.MKOverlay);
    constructor();
    /**
     * An array of location indices corresponding to their respective colors.
     */
    locations: CoreGraphics.CGFloat[]
    /**
     * Sets the colors and corresponding unit distance values to create gradients.
     * @paramLabel _
     * @paramLabel locations
     */
    setColors(param1: UIKit.UIColor[], locations: CoreGraphics.CGFloat[]): void;
}