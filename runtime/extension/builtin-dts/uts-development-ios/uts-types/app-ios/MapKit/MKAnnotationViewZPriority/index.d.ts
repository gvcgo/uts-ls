import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * Constants that indicates the priority for ordering overlapping annotation views.
 */
export class MKAnnotationViewZPriority{
    /**
     * Creates an overlapping priority from the value.
     * @paramLabel _
     */
    constructor(param1: Swift.Float);
    /**
     * Creates an overlapping priority from the value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Float);
    rawValue: Swift.Float
    /**
     * The maximum allowed priority for overlapping views.
     */
    static max: MapKit.MKAnnotationViewZPriority
    /**
     * The default view overlapping priority for a view that is selected.
     */
    static defaultSelected: MapKit.MKAnnotationViewZPriority
    /**
     * The default view overlapping priority for a view that is unselected. 
     */
    static defaultUnselected: MapKit.MKAnnotationViewZPriority
    /**
     * The minimum allowed priority for overlapping views.
     */
    static min: MapKit.MKAnnotationViewZPriority
}