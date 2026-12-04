import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * The interface for an object that serves as the search template’s delegate.
 */
export interface CPSearchTemplateDelegate<CPSearchTemplateDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user selected an item from the search result.
     * @paramLabel _
     * @paramLabel updatedSearchText
     * @paramLabel completionHandler
     */
    searchTemplate<CPSearchTemplateDelegate>(param1: CarPlay.CPSearchTemplate, updatedSearchText: Swift.String, completionHandler: (param0: (CarPlay.CPListItem[]))=> void): void;
    /**
     * Tells the delegate that the user selected an item from the search result.
     * @paramLabel _
     * @paramLabel updatedSearchText
     */
    searchTemplate<CPSearchTemplateDelegate>(param1: CarPlay.CPSearchTemplate, updatedSearchText: Swift.String): CarPlay.CPListItem[];
    /**
     * Tells the delegate that the user selected an item from the search result.
     * @paramLabel _
     * @paramLabel selectedResult
     * @paramLabel completionHandler
     */
    searchTemplate<CPSearchTemplateDelegate>(param1: CarPlay.CPSearchTemplate, selectedResult: CarPlay.CPListItem, completionHandler: (param0: void)=> void): void;
    /**
     * Tells the delegate that the user selected an item from the search result.
     * @paramLabel _
     * @paramLabel selectedResult
     */
    searchTemplate<CPSearchTemplateDelegate>(param1: CarPlay.CPSearchTemplate, selectedResult: CarPlay.CPListItem): void;
    /**
     * Tells the delegate that the user tapped the keyboard’s search button.
     * @paramLabel _
     */
    searchTemplateSearchButtonPressed<CPSearchTemplateDelegate>(param1: CarPlay.CPSearchTemplate): void;
}