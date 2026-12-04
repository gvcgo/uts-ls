import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace UIScene{
    /**
     * Options you specify when asking a scene to open a URL.
     */
    export class OpenExternalURLOptions extends ObjectiveC.NSObject{
        /**
         * A Boolean value that indicates whether URLs must be universal links and have a configured app to open them. 
         */
        universalLinksOnly: Swift.Bool
        /**
         * An object you use to send tap event attribution data to the browser for Private Click Measurement.
         */
        eventAttribution: UIKit.UIEventAttribution
        constructor();
    }
}