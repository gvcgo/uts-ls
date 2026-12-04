import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

export namespace ARHitTestResult{
    /**
     * Possible types for specifying a hit-test search, or for the result of a hit-test search.
     */
    export class ResultType{
        /**
         * Creates a result type.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A point on a surface detected by ARKit, but not part of any detected planes.
         */
        static featurePoint: ARKit.ARHitTestResult.ResultType
        /**
         * A point on a real-world planar surface detected during the search, whose orientation is perpendicular to gravity.
         */
        static estimatedHorizontalPlane: ARKit.ARHitTestResult.ResultType
        /**
         * A point on a real-world planar surface detected during the search, whose orientation is parallel to gravity.
         */
        static estimatedVerticalPlane: ARKit.ARHitTestResult.ResultType
        /**
         * A point on a real-world plane (already detected with the 
 option), without considering the plane's size.
         */
        static existingPlane: ARKit.ARHitTestResult.ResultType
        /**
         * A point on a real-world plane (already detected with the 
 option), respecting the plane's estimated size.
         */
        static existingPlaneUsingExtent: ARKit.ARHitTestResult.ResultType
        /**
         * A point on a real-world plane (already detected with the 
 option), respecting the plane's estimated size and shape.
         */
        static existingPlaneUsingGeometry: ARKit.ARHitTestResult.ResultType
    }
}