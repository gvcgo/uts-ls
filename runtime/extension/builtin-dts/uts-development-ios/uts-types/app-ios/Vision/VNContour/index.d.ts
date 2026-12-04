import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Vision from 'Vision';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A class that represents a detected contour in an image.
 */
export class VNContour extends ObjectiveC.NSObject{
    /**
     * The contour object’s index path.
     */
    indexPath: Foundation.IndexPath
    /**
     * The total number of detected child contours.
     */
    childContourCount: Swift.Int
    /**
     * An array of contours that this contour encloses.
     */
    childContours: Vision.VNContour[]
    /**
     * Retrieves the child contour object at the specified index.
     * @paramLabel at
     */
    childContour(at: Swift.Int): Vision.VNContour;
    /**
     * The contour’s number of points.
     */
    pointCount: Swift.Int
    /**
     * The contour object as a path in normalized coordinates.
     */
    normalizedPath: CoreGraphics.CGPath
    /**
     * The aspect ratio of the contour.
     */
    aspectRatio: Swift.Float
    /**
     * Simplifies the contour to a polygon using a Ramer-Douglas-Peucker algorithm.
     * @paramLabel epsilon
     */
    polygonApproximation(epsilon: Swift.Float): Vision.VNContour;
    /**
     * The contour’s array of points in normalized coordinates.
     */
    normalizedPoints: Swift.SIMD2<Swift.Float>[]
}