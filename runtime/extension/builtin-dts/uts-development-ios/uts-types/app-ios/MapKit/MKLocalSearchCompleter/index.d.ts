export * from "./ResultType"
export * from "./FilterType"

import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as Swift from 'Swift';

/**
 * A utility object for generating a list of completion strings based on a partial search string that you provide.
 */
export class MKLocalSearchCompleter extends ObjectiveC.NSObject{
    /**
     * The search string for which you want completions.
     */
    queryFragment: Swift.String
    /**
     * The region that defines the geographic scope of the search.
     */
    region: MapKit.MKCoordinateRegion
    /**
     * The filter options for the search results.
     */
    filterType: MapKit.MKLocalSearchCompleter.FilterType
    /**
     * The types of search completions to include.
     */
    resultTypes: MapKit.MKLocalSearchCompleter.ResultType
    /**
     * A filter that lists point of interest categories to include or exclude in the search.
     */
    pointOfInterestFilter: MapKit.MKPointOfInterestFilter
    /**
     * The object that receives the completion results.
     */
    delegate: MapKit.MKLocalSearchCompleterDelegate
    /**
     * The most recently received search completions.
     */
    results: MapKit.MKLocalSearchCompletion[]
    /**
     * A Boolean value indicating whether a search operation is in progress.
     */
    isSearching: Swift.Bool
    /**
     * Cancels an in-progress search operation. 
     */
    cancel(): void;
    constructor();
}