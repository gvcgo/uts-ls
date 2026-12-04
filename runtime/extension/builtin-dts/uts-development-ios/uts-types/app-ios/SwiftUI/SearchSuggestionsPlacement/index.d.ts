export * from "./Set"

import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A structure that defines ways in which search suggestions may be placed.
 */
export class SearchSuggestionsPlacement{
    /**
     * Search suggestions render automatically based on the surrounding
 
context.
     */
    static automatic: SwiftUI.SearchSuggestionsPlacement
    /**
     * Search suggestions render inside of a menu attached to the search field.
     */
    static menu: SwiftUI.SearchSuggestionsPlacement
    /**
     * Search suggestions render in the main content of the app.
     */
    static content: SwiftUI.SearchSuggestionsPlacement
}