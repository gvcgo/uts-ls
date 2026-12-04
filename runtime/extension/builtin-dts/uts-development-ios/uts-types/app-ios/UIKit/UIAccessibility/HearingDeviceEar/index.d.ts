import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIAccessibility{
    /**
     * Constants that specify how a person is using a hearing device.
     */
    export class HearingDeviceEar{
        /**
         * Creates a structure that represents a hearing-device ear with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A constant that represents the left ear.
         */
        static left: UIKit.UIAccessibility.HearingDeviceEar
        /**
         * A constant that represents the right ear.
         */
        static right: UIKit.UIAccessibility.HearingDeviceEar
        /**
         * A constant that represents both ears.
         */
        static both: UIKit.UIAccessibility.HearingDeviceEar
    }
}