import * as ManagedSettingsUI from 'ManagedSettingsUI';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace ShieldConfiguration{
    export class Label{
        text: Swift.String
        color: UIKit.UIColor
        /**
         * @paramLabel text
         * @paramLabel color
         */
        constructor(text: Swift.String, color: UIKit.UIColor);
    }
}