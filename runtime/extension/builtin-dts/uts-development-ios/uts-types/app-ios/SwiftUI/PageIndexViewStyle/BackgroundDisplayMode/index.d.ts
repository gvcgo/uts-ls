import * as SwiftUI from 'SwiftUI';

export namespace PageIndexViewStyle{
    /**
     * The background style for the page index view.
     */
    export class BackgroundDisplayMode{
        /**
         * Background will use the default for the platform.
         */
        static automatic: SwiftUI.PageIndexViewStyle.BackgroundDisplayMode
        /**
         * Background is only shown while the index view is interacted with.
         */
        static interactive: SwiftUI.PageIndexViewStyle.BackgroundDisplayMode
        /**
         * Background is always displayed behind the page index view.
         */
        static always: SwiftUI.PageIndexViewStyle.BackgroundDisplayMode
        /**
         * Background is never displayed behind the page index view.
         */
        static never: SwiftUI.PageIndexViewStyle.BackgroundDisplayMode
    }
}