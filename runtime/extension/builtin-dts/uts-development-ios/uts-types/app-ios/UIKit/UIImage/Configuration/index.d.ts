import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

export namespace UIImage{
    /**
     * A configuration object that contains the traits that the system uses when selecting the current image variant.
     */
    export class Configuration extends ObjectiveC.NSObject{
        /**
         * The traits associated with the image configuration.
         */
        traitCollection: UIKit.UITraitCollection
        /**
         * Returns a new configuration object that merges the current traits with the traits from the specified trait collection.
         * @paramLabel _
         */
        withTraitCollection(param1: UIKit.UITraitCollection): Configuration;
        /**
         * Returns a configuration object that applies the specified configuration values on top of the current object’s values.
         * @paramLabel _
         */
        applying(param1: UIKit.UIImage.Configuration): Configuration;
    }
}