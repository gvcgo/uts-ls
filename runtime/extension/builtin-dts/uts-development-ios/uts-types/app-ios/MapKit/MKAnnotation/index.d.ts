import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';

/**
 * An interface for associating your content with a specific map location. 
 */
export interface MKAnnotation<MKAnnotation> extends NSObjectProtocol{
    /**
     * The center point (specified as a map coordinate) of the annotation.
     */
    coordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * The string containing the annotation’s title.
     */
    title: Swift.String
    /**
     * The string containing the annotation’s subtitle.
     */
    subtitle: Swift.String
}