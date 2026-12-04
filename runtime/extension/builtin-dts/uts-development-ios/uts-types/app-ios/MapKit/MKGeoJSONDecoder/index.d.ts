import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MapKit from 'MapKit';

/**
 * An object that decodes GeoJSON objects into MapKit types.
 */
export class MKGeoJSONDecoder extends ObjectiveC.NSObject{
    /**
     * Decodes the provided data into native MapKit types that can be displayed on a map.
     * @paramLabel _
     */
    decode(param1: Foundation.Data): MapKit.MKGeoJSONObject[];
    constructor();
}