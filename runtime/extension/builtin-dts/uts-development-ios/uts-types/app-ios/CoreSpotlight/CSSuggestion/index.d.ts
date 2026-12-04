export * from "./SuggestionKind"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * The kind of suggestion to use in a query.
 */
export class CSSuggestion extends ObjectiveC.NSObject{
    /**
     * The type of suggestion.
     */
    suggestionKind: CoreSpotlight.CSSuggestion.SuggestionKind
    /**
     * Compares the suggestion with a second specified suggestion.
     * @paramLabel byRank
     */
    compare(byRank: CoreSpotlight.CSSuggestion): Foundation.ComparisonResult;
    /**
     * Compares the suggestion with a second specified suggestion.
     * @paramLabel _
     */
    compare(param1: CoreSpotlight.CSSuggestion): Foundation.ComparisonResult;
    constructor();
    localizedAttributedSuggestion: Foundation.AttributedString
}