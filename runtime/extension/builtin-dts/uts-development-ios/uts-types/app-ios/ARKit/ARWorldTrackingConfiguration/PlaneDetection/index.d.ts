import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

export namespace ARWorldTrackingConfiguration{
    /**
     * Options for whether and how the framework detects flat surfaces in captured images. 
     */
    export class PlaneDetection{
        /**
         * Creates plane detection options.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The session detects planar surfaces that are perpendicular to gravity.
         */
        static horizontal: ARKit.ARWorldTrackingConfiguration.PlaneDetection
        /**
         * The session detects surfaces that are parallel to gravity, regardless of other orientation.
         */
        static vertical: ARKit.ARWorldTrackingConfiguration.PlaneDetection
    }
}