import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A rectangular area on a two-dimensional map projection.
 */
export class MKMapRect{
    /**
     * Creates a new 
 structure from the specified values.
     */
    constructor();
    /**
     * Creates a new 
 structure from the specified values.
     * @paramLabel origin
     * @paramLabel size
     */
    constructor(origin: MapKit.MKMapPoint, size: MapKit.MKMapSize);
    /**
     * The map rectangle that represents the world in the two-dimensional map projection. 
     */
    static world: MapKit.MKMapRect
    /**
     * The null map rectangle.
     */
    static null: MapKit.MKMapRect
    /**
     * Creates a new 
 structure from the specified values.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel width
     * @paramLabel height
     */
    constructor(x: Swift.Double, y: Swift.Double, width: Swift.Double, height: Swift.Double);
    /**
     * Returns the minimum x-axis value of the specified rectangle.
     */
    minX: Swift.Double
    /**
     * Returns the minimum y-axis value of the specified rectangle.
     */
    minY: Swift.Double
    /**
     * Returns the mid-point along the x-axis of the specified rectangle.
     */
    midX: Swift.Double
    /**
     * Returns the mid-point along the y-axis of the specified rectangle.
     */
    midY: Swift.Double
    /**
     * Returns the maximum x-axis value of the specified rectangle.
     */
    maxX: Swift.Double
    /**
     * Returns the maximum y-axis value of the specified rectangle.
     */
    maxY: Swift.Double
    /**
     * Returns the width of the map rectangle.
     */
    width: Swift.Double
    /**
     * Returns the height of the map rectangle.
     */
    height: Swift.Double
    /**
     * Returns a Boolean indicating whether the specified rectangle is null.
     */
    isNull: Swift.Bool
    /**
     * Returns a Boolean value indicating whether the specified rectangle has no area.
     */
    isEmpty: Swift.Bool
    /**
     * Returns a rectangle representing the union of the two rectangles.
     * @paramLabel _
     */
    union(param1: MapKit.MKMapRect): MapKit.MKMapRect;
    /**
     * Returns the rectangle representing the intersection of two rectangles.
     * @paramLabel _
     */
    intersection(param1: MapKit.MKMapRect): MapKit.MKMapRect;
    /**
     * Returns the specified rectangle inset by the specified amounts.
     * @paramLabel dx
     * @paramLabel dy
     */
    insetBy(dx: Swift.Double, dy: Swift.Double): MapKit.MKMapRect;
    /**
     * Returns a rectangle whose origin point is shifted by the specified amount.
     * @paramLabel dx
     * @paramLabel dy
     */
    offsetBy(dx: Swift.Double, dy: Swift.Double): MapKit.MKMapRect;
    /**
     * Returns Boolean value indicating whether one rectangle contains another.
     * @paramLabel _
     */
    contains(param1: MapKit.MKMapPoint): Swift.Bool;
    /**
     * Returns Boolean value indicating whether one rectangle contains another.
     * @paramLabel _
     */
    contains(param1: MapKit.MKMapRect): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether two rectangles intersect each other.
     * @paramLabel _
     */
    intersects(param1: MapKit.MKMapRect): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the specified map rectangle crosses the 180th meridian.
     */
    spans180thMeridian: Swift.Bool
    /**
     * Normalizes the portion of the specified rectangle that lies outside the world map boundaries.
     */
    remainder: MapKit.MKMapRect
}