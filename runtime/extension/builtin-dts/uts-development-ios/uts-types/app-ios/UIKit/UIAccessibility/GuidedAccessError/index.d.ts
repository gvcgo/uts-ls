export * from "./Code"

import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

export namespace UIAccessibility{
    /**
     * A Guided Access error.
     */
    export class GuidedAccessError{
        _nsError: Foundation.NSError
        /**
         * Creates a Guided Access error.
         * @paramLabel _nsError
         */
        constructor(_nsError: Foundation.NSError);
        /**
         * The Guided Access error domain.
         */
        static errorDomain: Swift.String
        /**
         * An error that indicates the app isn’t authorized to perform the requested action.
         */
        static permissionDenied: UIKit.UIAccessibility.GuidedAccessError.Code
        /**
         * An error that indicates a failure for an unspecified reason.
         */
        static failed: UIKit.UIAccessibility.GuidedAccessError.Code
    }
}