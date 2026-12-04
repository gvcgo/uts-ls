import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as Swift from 'Swift';

/**
 * An abstract class that defines the basic properties for all shape-based overlay objects.
 */
export class MKShape extends ObjectiveC.NSObject{
    /**
     * The title of the shape annotation.
     */
    title: Swift.String
    /**
     * The subtitle of the shape annotation.
     */
    subtitle: Swift.String
    constructor();
}