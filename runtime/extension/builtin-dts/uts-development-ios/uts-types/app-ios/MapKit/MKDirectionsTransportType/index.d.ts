import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * Constants that specify the type of conveyance to be used. 
 */
export class MKDirectionsTransportType{
    /**
     * Creates a direction transport type using a raw unsigned integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Directions suitable for use while driving.
     */
    static automobile: MapKit.MKDirectionsTransportType
    /**
     * Directions suitable for a pedestrian.
     */
    static walking: MapKit.MKDirectionsTransportType
    /**
     * Directions suitable for public transportation.
     */
    static transit: MapKit.MKDirectionsTransportType
    /**
     * Directions suitable for any transportation option.
     */
    static any: MapKit.MKDirectionsTransportType
}