import * as SwiftUI from 'SwiftUI';

export namespace SearchFieldPlacement{
    /**
     * A structure that defines the display behavior of a search field
 
when in the navigation bar drawer.
     */
    export class NavigationBarDrawerDisplayMode{
        /**
         * Allow the search field to be collapsed as the user scrolls
 
their content.
         */
        static automatic: SwiftUI.SearchFieldPlacement.NavigationBarDrawerDisplayMode
        /**
         * Always display the search field no matter the scroll position of
 
the user’s content.
         */
        static always: SwiftUI.SearchFieldPlacement.NavigationBarDrawerDisplayMode
    }
}