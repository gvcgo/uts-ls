import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';

export namespace OpenURLAction{
    /**
     * The result of a custom open URL action.
     */
    export class Result{
        /**
         * The handler opened the URL.
         */
        static handled: SwiftUI.OpenURLAction.Result
        /**
         * The handler discarded the URL.
         */
        static discarded: SwiftUI.OpenURLAction.Result
        /**
         * The handler asks the system to open the original URL.
         */
        static systemAction: SwiftUI.OpenURLAction.Result
        /**
         * The handler asks the system to open the modified URL.
         * @paramLabel _
         */
        static systemAction(param1: Foundation.URL): SwiftUI.OpenURLAction.Result;
    }
}