import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as Swift from 'Swift';

export namespace MKRoute{
    /**
     * One portion of an overall route. 
     */
    export class Step extends ObjectiveC.NSObject{
        /**
         * The written instructions for following the path represented by this step.
         */
        instructions: Swift.String
        /**
         * Additional notices that apply to the step.
         */
        notice: Swift.String
        /**
         * The detailed step geometry.
         */
        polyline: MapKit.MKPolyline
        /**
         * The step distance in meters.
         */
        distance: Swift.Double
        /**
         * The transport type of the step.
         */
        transportType: MapKit.MKDirectionsTransportType
        constructor();
    }
}