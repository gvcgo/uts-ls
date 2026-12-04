import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A find session object that wraps a searchable object implementing the text-searching protocol.
 */
export class UITextSearchingFindSession extends UIKit.UIFindSession{
    /**
     * The object to search, responsible for performing the search operation and decorating the results.
     */
    searchableObject: UIKit.__UITextSearching
    /**
     * Initializes an object to manage the search for the searchable object you specify.
     * @paramLabel searchableObject
     */
    constructor(searchableObject: UIKit.__UITextSearching);
    /**
     * Initializes an object to manage the search for the searchable object you specify.
     * @paramLabel searchableObject
     */
    constructor<SearchableObject>(searchableObject: SearchableObject);
}