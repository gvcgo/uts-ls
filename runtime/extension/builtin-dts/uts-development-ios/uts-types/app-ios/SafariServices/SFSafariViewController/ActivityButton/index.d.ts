import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as SafariServices from 'SafariServices';

export namespace SFSafariViewController{
    export class ActivityButton extends ObjectiveC.NSObject{
        /**
         * @paramLabel templateImage
         * @paramLabel extensionIdentifier
         */
        constructor(templateImage: UIKit.UIImage, extensionIdentifier: Swift.String);
        templateImage: UIKit.UIImage
        extensionIdentifier: Swift.String
    }
}