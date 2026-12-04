import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An interaction that provides text finding and replacing operations using a system find panel.
 */
export class UIFindInteraction extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates when the find panel displays onscreen.
     */
    isFindNavigatorVisible: Swift.Bool
    /**
     * The object that manages the state, presentation, and behavior of an active search.
     */
    activeFindSession: UIKit.UIFindSession
    /**
     * The search query with which to prepopulate the find panel’s search text field.
     */
    searchText: Swift.String
    /**
     * The replacement string with which to prepopulate the find panel’s replace text field.
     */
    replacementText: Swift.String
    /**
     * A closure that populates the search options for a find interaction.
     */
    optionsMenuProvider: (param0: (UIKit.UIMenuElement[]))=> UIKit.UIMenu
    /**
     * An object that updates your app’s presentation and provides the session object for managing the interaction’s search.
     */
    delegate: UIKit.UIFindInteractionDelegate
    /**
     * Initializes a find interaction object with the delegate object you specify.
     * @paramLabel sessionDelegate
     */
    constructor(sessionDelegate: UIKit.UIFindInteractionDelegate);
    /**
     * Begins a search, displaying the find panel.
     * @paramLabel showingReplace
     */
    presentFindNavigator(showingReplace: Swift.Bool): void;
    /**
     * Dismisses the find panel, if present.
     */
    dismissFindNavigator(): void;
    /**
     * Highlights the next found result in the content, relative to the currently highlighted result.
     */
    findNext(): void;
    /**
     * Highlights the previously found result in the document, relative to the currently highlighted result.
     */
    findPrevious(): void;
    /**
     * Updates the results the interface displays for the active search.
     */
    updateResultCount(): void;
}