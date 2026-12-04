import * as UIKit from 'UIKit';

/**
 * A set of standard methods that apps can adopt to support editing.
 */
export interface UIResponderStandardEditActions<UIResponderStandardEditActions> extends NSObjectProtocol{
    /**
     * Removes the selected content and writes the data for it to the pasteboard.
     * @paramLabel _
     */
    cut<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Copies the selected content to the pasteboard.
     * @paramLabel _
     */
    copy<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Pastes the current contents of the pasteboard into your app’s interface.
     * @paramLabel _
     */
    paste<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Pastes the current contents of the pasteboard into your app’s interface using the text style of the target.
     * @paramLabel _
     */
    pasteAndMatchStyle<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Pastes the current contents of the pasteboard into your app’s interface and navigates to the entity it references.
     * @paramLabel _
     */
    pasteAndGo<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Pastes the current contents of the pasteboard into your app’s interface and performs a search.
     * @paramLabel _
     */
    pasteAndSearch<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Selects the content in your responder.
     * @paramLabel _
     */
    select<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Selects all of the content in the current responder. 
     * @paramLabel _
     */
    selectAll<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Removes the selected content from your interface.
     * @paramLabel _
     */
    delete<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Changes the writing direction to left-to-right.
     * @paramLabel _
     */
    makeTextWritingDirectionLeftToRight<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Changes the writing direction to right-to-left.
     * @paramLabel _
     */
    makeTextWritingDirectionRightToLeft<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Toggles the bold style information of the selected text.
     * @paramLabel _
     */
    toggleBoldface<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Toggles the italic style information of the selected text.
     * @paramLabel _
     */
    toggleItalics<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Toggles the underline style information of the selected text.
     * @paramLabel _
     */
    toggleUnderline<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Increases the size of the current object by one unit.
     * @paramLabel _
     */
    increaseSize<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Decreases the size of the current object by one unit.
     * @paramLabel _
     */
    decreaseSize<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Begins a search for content in your app’s interface.
     * @paramLabel _
     */
    find<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Begins a search for content in your app’s interface and provides a replacement.
     * @paramLabel _
     */
    findAndReplace<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Finds the next match in your app’s interface.
     * @paramLabel _
     */
    findNext<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Finds the previous match in your app’s interface.
     * @paramLabel _
     */
    findPrevious<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Begins a search for the selected content in your app’s interface.
     * @paramLabel _
     */
    useSelectionForFind<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Tells your app to update the attributes of the currently selected text. 
     * @paramLabel conversionHandler
     */
    updateTextAttributes<UIResponderStandardEditActions>(conversionHandler: (param0: ())=> ): void;
    /**
     * Tells your app to print available content.
     * @paramLabel _
     */
    printContent<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Changes a title.
     * @paramLabel _
     */
    rename<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Duplicates data.
     * @paramLabel _
     */
    duplicate<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Prompts a person to specify a new location and moves data to that location.
     * @paramLabel _
     */
    move<UIResponderStandardEditActions>(param1: any): void;
    /**
     * Exports data in different file formats or to other apps.
     * @paramLabel _
     */
    export<UIResponderStandardEditActions>(param1: any): void;
}