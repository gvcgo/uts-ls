import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UISheetPresentationController{
    export namespace Detent{
        /**
         * Constants that identify system detent sizes.
         */
        export class Identifier{
            /**
             * Creates a detent identifier with the specified raw value.
             * @paramLabel _
             */
            constructor(param1: Swift.String);
            /**
             * Creates a detent identifier with the specified raw value.
             * @paramLabel rawValue
             */
            constructor(rawValue: Swift.String);
            rawValue: Swift.String
            /**
             * The identifier for the system's medium detent.
             */
            static medium: UIKit.UISheetPresentationController.Detent.Identifier
            /**
             * The identifier for the system's large detent.
             */
            static large: UIKit.UISheetPresentationController.Detent.Identifier
        }
    }
}