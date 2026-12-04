import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace UIScene{
    /**
     * Options that UIKit provides when asking your app to open a URL.
     */
    export class OpenURLOptions extends ObjectiveC.NSObject{
        /**
         * The bundle ID of the app that originated the request.
         */
        sourceApplication: Swift.String
        /**
         * A property-list object that contains the annotation data provided by a document interaction controller.
         */
        annotation: any
        /**
         * A Boolean value that indicates whether you should open the URL at its current location instead of copying it to your app’s container.
         */
        openInPlace: Swift.Bool
        /**
         * An event attribution associated with the URL to open.
         */
        eventAttribution: UIKit.UIEventAttribution
    }
}