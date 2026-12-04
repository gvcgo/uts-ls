import * as Swift from 'Swift';
import * as MapKit from 'MapKit';
import * as CoreLocation from 'CoreLocation';

/**
 * An interface for associating content with a specific map region.  
 */
export interface MKOverlay<MKOverlay> extends MKAnnotation, NSObjectProtocol{
    /**
     * The approximate center point of the overlay area.
     */
    coordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * The projected rectangle that encompasses the overlay.
     */
    boundingMapRect: MapKit.MKMapRect
    /**
     * Returns a Boolean indicating whether the specified rectangle intersects the receiver’s shape.
     * @paramLabel _
     */
    intersects<MKOverlay>(param1: MapKit.MKMapRect): Swift.Bool;
    /**
     * Returns a Boolean indicating whether the overlay content replaces the underlying map content.
     */
    canReplaceMapContent<MKOverlay>(): Swift.Bool;
}