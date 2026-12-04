import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as MapKit from 'MapKit';

/**
 * A class you use to request a LookAround scene at the location you specify.
 */
export class MKLookAroundSceneRequest extends ObjectiveC.NSObject{
    /**
     * Creates a LookAround scene with the location described by the specified map item.
     * @paramLabel coordinate
     */
    constructor(coordinate: CoreLocation.CLLocationCoordinate2D);
    /**
     * Creates a LookAround scene with the location described by the specified map item.
     * @paramLabel mapItem
     */
    constructor(mapItem: MapKit.MKMapItem);
    /**
     * A coordinate value that describes the location of the LookAround scene.
     */
    coordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * A map item that describes the location of the LookAround scene.
     */
    mapItem: MapKit.MKMapItem
    /**
     * A Boolean value that indicates if the cancellation of a scene request was successful.
     */
    isCancelled: Swift.Bool
    /**
     * A Boolean value that indicates whether a scene request is loading.
     */
    isLoading: Swift.Bool
    /**
     * Requests a LookAround scene and calls the specified completion handler.
     * @paramLabel _
     */
    getSceneWithCompletionHandler(param1: (param0: [MapKit.MKLookAroundScene, Error])=> void): void;
    scene: MapKit.MKLookAroundScene
    /**
     * Cancels the pending scene request.
     */
    cancel(): void;
}