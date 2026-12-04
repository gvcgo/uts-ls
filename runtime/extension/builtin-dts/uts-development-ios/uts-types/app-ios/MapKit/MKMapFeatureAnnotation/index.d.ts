export * from "./FeatureType"

import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';

/**
 * A class that describes an annotation element on the map’s display such as a point of interest, territorial boundary, or physical feature.
 */
export class MKMapFeatureAnnotation extends ObjectiveC.NSObject{
    /**
     * The type of map feature this annotation represents.
     */
    featureType: MapKit.MKMapFeatureAnnotation.FeatureType
    /**
     * The icon style of a feature annotation.
     */
    iconStyle: MapKit.MKIconStyle
    /**
     * The feature annotation’s point of interest category.
     */
    pointOfInterestCategory: MapKit.MKPointOfInterestCategory
}