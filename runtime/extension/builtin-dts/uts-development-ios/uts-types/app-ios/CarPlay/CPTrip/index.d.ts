import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as CarPlay from 'CarPlay';

/**
 * An object that represents a journey between an origin and a destination. 
 */
export class CPTrip extends ObjectiveC.NSObject{
    /**
     * Creates a trip with an origin, destination, and route choices.
     * @paramLabel origin
     * @paramLabel destination
     * @paramLabel routeChoices
     */
    constructor(origin: MapKit.MKMapItem, destination: MapKit.MKMapItem, routeChoices: CarPlay.CPRouteChoice[]);
    /**
     * The trip's origin.
     */
    origin: MapKit.MKMapItem
    /**
     * The trip's destination.
     */
    destination: MapKit.MKMapItem
    /**
     * The list of route choices for the trip.
     */
    routeChoices: CarPlay.CPRouteChoice[]
    /**
     * A custom object associated with the trip.
     */
    userInfo: any
}