import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The decoded representation of a GeoJSON feature.
 */
export class MKGeoJSONFeature extends ObjectiveC.NSObject{
    /**
     * An optional identifier that is returned as a string.
     */
    identifier: Swift.String
    /**
     * Optional serialized JSON data that corresponds to the properties key.
     */
    properties: Foundation.Data
    /**
     * The shape or shapes associated with the GeoJSON feature.
     */
    geometry: MapKit.MKShape[]
    constructor();
}