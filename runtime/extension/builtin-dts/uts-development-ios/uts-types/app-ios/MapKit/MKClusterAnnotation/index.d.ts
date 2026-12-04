import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as Swift from 'Swift';

/**
 * An annotation that groups two or more distinct annotations into a single entity.  
 */
export class MKClusterAnnotation extends ObjectiveC.NSObject{
    /**
     * The title string to display for the group of annotations.
     */
    title: Swift.String
    /**
     * The subtitle string to display for the group of annotations.
     */
    subtitle: Swift.String
    /**
     * The annotations that are grouped together by the cluster.
     */
    memberAnnotations: MapKit.MKAnnotation[]
    /**
     * Initializes the cluster annotations with the specified individual annotations.
     * @paramLabel memberAnnotations
     */
    constructor(memberAnnotations: MapKit.MKAnnotation[]);
}