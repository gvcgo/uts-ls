import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A class you use to customize the annotation view icon of a point of interest (POI) on the map.
 */
export class MKIconStyle extends ObjectiveC.NSObject{
    /**
     * The background color of the icon.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The icon image.
     */
    image: UIKit.UIImage
}