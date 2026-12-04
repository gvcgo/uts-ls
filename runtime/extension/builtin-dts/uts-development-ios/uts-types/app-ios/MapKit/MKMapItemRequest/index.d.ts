import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A utility class you use to request additional information about a map feature.
 */
export class MKMapItemRequest extends ObjectiveC.NSObject{
    /**
     * Creates a new map item request with the specified feature annotation.
     * @paramLabel mapFeatureAnnotation
     */
    constructor(mapFeatureAnnotation: MapKit.MKMapFeatureAnnotation);
    /**
     * Requests a map item and calls the provided completion handler.
     * @paramLabel completionHandler
     */
    getMapItem(completionHandler: (param0: [MapKit.MKMapItem, Error])=> void): void;
    mapItem: MapKit.MKMapItem
    /**
     * Cancels an in-progress map item request.
     */
    cancel(): void;
    /**
     * The feature annotation this map item represents.
     */
    featureAnnotation: MapKit.MKMapFeatureAnnotation
    /**
     * A Boolean value that indicates if the cancellation of the request was successful.
     */
    isCancelled: Swift.Bool
    /**
     * A Boolean value that indicates if the request is loading.
     */
    isLoading: Swift.Bool
}