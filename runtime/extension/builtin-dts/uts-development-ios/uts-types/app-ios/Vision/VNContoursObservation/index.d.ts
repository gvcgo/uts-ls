import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

/**
 * An object that represents the detected contours in an image.
 */
export class VNContoursObservation extends Vision.VNObservation{
    /**
     * The total number of detected contours.
     */
    contourCount: Swift.Int
    /**
     * Retrieves the contour object at the specified index path.
     * @paramLabel at
     */
    contour(at: Swift.Int): Vision.VNContour;
    /**
     * The total number of detected top-level contours.
     */
    topLevelContourCount: Swift.Int
    /**
     * An array of contours that don’t have another contour enclosing them.
     */
    topLevelContours: Vision.VNContour[]
    /**
     * Retrieves the contour object at the specified index path.
     * @paramLabel at
     */
    contour(at: Foundation.IndexPath): Vision.VNContour;
    /**
     * The detected contours as a path object in normalized coordinates.
     */
    normalizedPath: CoreGraphics.CGPath
    constructor();
}