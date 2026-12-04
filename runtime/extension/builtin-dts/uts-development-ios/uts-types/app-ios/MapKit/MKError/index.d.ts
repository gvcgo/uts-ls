export * from "./Code"

import * as Swift from 'Swift';
import * as MapKit from 'MapKit';
import * as Foundation from 'Foundation';

/**
 * Error constants for the MapKit framework.
 */
export class MKError{
    _nsError: Foundation.NSError
    /**
     * Creates an error using the specified code and user info dictionary.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain.
     */
    static errorDomain: Swift.String
    /**
     * An unknown error occurred.
     */
    static unknown: MapKit.MKError.Code
    /**
     * The map server was unable to return the desired information.
     */
    static serverFailure: MapKit.MKError.Code
    /**
     * The data was not loaded because data throttling is in effect.
     */
    static loadingThrottled: MapKit.MKError.Code
    /**
     * The specified placemark could not be found.
     */
    static placemarkNotFound: MapKit.MKError.Code
    /**
     * Directions to the specified location are not available.
     */
    static directionsNotFound: MapKit.MKError.Code
    /**
     * GeoJSON decoding failed.
     */
    static decodingFailed: MapKit.MKError.Code
}