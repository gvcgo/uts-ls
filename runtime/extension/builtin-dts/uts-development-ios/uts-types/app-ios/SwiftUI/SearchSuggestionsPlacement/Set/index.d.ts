import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export namespace SearchSuggestionsPlacement{
    /**
     * An efficient set of search suggestion display modes.
     */
    export class Set{
        /**
         * The raw value that records the search suggestion display modes.
         */
        rawValue: Swift.Int
        /**
         * A set containing the menu display mode.
         */
        static menu: SwiftUI.SearchSuggestionsPlacement.Set
        /**
         * A set containing placements with the apps main content, excluding
 
the menu placement.
         */
        static content: SwiftUI.SearchSuggestionsPlacement.Set
        /**
         * Creates a set containing the elements of the given array literal.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
    }
}