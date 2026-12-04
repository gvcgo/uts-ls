import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as SafariServices from 'SafariServices';
import * as Swift from 'Swift';

export namespace SFSafariViewController{
    /**
     * A configuration object that defines how a Safari view controller should be initialized.
     */
    export class Configuration extends ObjectiveC.NSObject{
        /**
         * A value that specifies whether Safari should enter Reader mode, if it is available.
         */
        entersReaderIfAvailable: Swift.Bool
        barCollapsingEnabled: Swift.Bool
        activityButton: SafariServices.SFSafariViewController.ActivityButton
        /**
         * An object you use to send tap event attribution data to the browser for Private Click Measurement.
         */
        eventAttribution: UIKit.UIEventAttribution
        constructor();
    }
}