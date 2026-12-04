import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A structure you use to tell the map which kinds of features users can interact with.
 */
export class MKMapFeatureOptions{
    /**
     * Creates a new feature option structure with the specified value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * The option that represents points of interest such as museums, cafes, parks, or schools.
     */
    static pointsOfInterest: MapKit.MKMapFeatureOptions
    /**
     * The option that represents territorial boundaries such as a national border, a state boundary, or a neighborhood.
     */
    static territories: MapKit.MKMapFeatureOptions
    /**
     * The option that represents physical map features such as mountain ranges, rivers, and ocean basins.
     */
    static physicalFeatures: MapKit.MKMapFeatureOptions
}