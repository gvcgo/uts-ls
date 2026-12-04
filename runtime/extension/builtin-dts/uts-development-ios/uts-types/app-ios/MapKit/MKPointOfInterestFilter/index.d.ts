import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A filter that includes or excludes point of interest categories from a map view, local search, or local search completer.
 */
export class MKPointOfInterestFilter extends ObjectiveC.NSObject{
    /**
     * A filter that includes all point of interest categories.
     */
    static includingAll: MapKit.MKPointOfInterestFilter
    /**
     * A filter that excludes all point of interest categories.
     */
    static excludingAll: MapKit.MKPointOfInterestFilter
    /**
     * Initialize the point of interest filter with a list of categories to include.
     * @paramLabel including
     */
    constructor(including: MapKit.MKPointOfInterestCategory[]);
    /**
     * Initialize the point of interest filter with a list of categories to include.
     * @paramLabel excluding
     */
    constructor(excluding: MapKit.MKPointOfInterestCategory[]);
    /**
     * Returns a Boolean value indicating whether the filter includes the point of interest category.
     * @paramLabel _
     */
    includes(param1: MapKit.MKPointOfInterestCategory): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the filter excludes the point of interest category.
     * @paramLabel _
     */
    excludes(param1: MapKit.MKPointOfInterestCategory): Swift.Bool;
    /**
     * Initialize the point of interest filter with a list of categories to include.
     */
    constructor();
}