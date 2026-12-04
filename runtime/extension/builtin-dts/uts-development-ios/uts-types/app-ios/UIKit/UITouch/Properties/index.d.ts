import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UITouch{
    /**
     * A bit mask of touch properties that may get updated.
     */
    export class Properties{
        /**
         * Creates a structure that represents the properties of a touch object.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        rawValue: Swift.Int
        /**
         * A touch property, representing force, in a bit mask.
         */
        static force: UIKit.UITouch.Properties
        /**
         * A touch property, representing azimuth, in a bit mask.
         */
        static azimuth: UIKit.UITouch.Properties
        /**
         * A touch property, representing altitude, in a bit mask.
         */
        static altitude: UIKit.UITouch.Properties
        /**
         * A touch property, representing location, in a bit mask.
         */
        static location: UIKit.UITouch.Properties
    }
}