export * from "./Identifier"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

export namespace UISheetPresentationController{
    /**
     * An object that represents a height where a sheet naturally rests.
     */
    export class Detent extends ObjectiveC.NSObject{
        /**
         * Creates a system detent for a sheet that’s approximately half the height of the screen, and is inactive in compact height.
         */
        static medium(): Detent;
        /**
         * Creates a system detent for a sheet at full height.
         */
        static large(): Detent;
        /**
         * The identifier of the detent.
         */
        identifier: UIKit.UISheetPresentationController.Detent.Identifier
        /**
         * Creates a custom detent for a sheet by computing its value according to the properties of the provided context.
         * @paramLabel identifier
         * @paramLabel resolver
         */
        static custom(identifier: UIKit.UISheetPresentationController.Detent.Identifier, resolver: (param0: (UIKit.UISheetPresentationControllerDetentResolutionContext))=> CoreGraphics.CGFloat): UIKit.UISheetPresentationController.Detent;
        /**
         * Resolves a detent to its value.
         * @paramLabel in
         */
        resolvedValue(_in: UIKit.UISheetPresentationControllerDetentResolutionContext): CoreGraphics.CGFloat;
    }
}