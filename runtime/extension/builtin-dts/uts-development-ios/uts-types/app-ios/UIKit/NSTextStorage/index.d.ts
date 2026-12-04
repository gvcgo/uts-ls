export * from "./EditActions"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The fundamental storage mechanism of TextKit that contains the text managed by the system.
 */
export class NSTextStorage extends Foundation.NSMutableAttributedString{
    /**
     * The layout managers for the text storage object.
     */
    layoutManagers: UIKit.NSLayoutManager[]
    /**
     * Adds a layout manager to the text storage object’s set of layout managers.
     * @paramLabel _
     */
    addLayoutManager(param1: UIKit.NSLayoutManager): void;
    /**
     * Removes a layout manager from the text storage object’s set of layout managers.
     * @paramLabel _
     */
    removeLayoutManager(param1: UIKit.NSLayoutManager): void;
    /**
     * A mask that describes the kinds of edits pending for the text storage object.
     */
    editedMask: UIKit.NSTextStorage.EditActions
    /**
     * The range of text that contains changes. 
     */
    editedRange: Foundation._NSRange
    /**
     * The difference between the current length of the edited range and its length before editing. 
     */
    changeInLength: Swift.Int
    /**
     * The delegate for the text storage object.
     */
    delegate: UIKit.NSTextStorageDelegate
    /**
     * Tracks changes made to the text storage object, allowing the text storage to record the full extent of changes.
     * @paramLabel _
     * @paramLabel range
     * @paramLabel changeInLength
     */
    edited(param1: UIKit.NSTextStorage.EditActions, range: Foundation._NSRange, changeInLength: Swift.Int): void;
    /**
     * Cleans up changes to the text storage object and notifies its delegate and layout managers of changes.
     */
    processEditing(): void;
    /**
     * A Boolean value that indicates whether the text storage object fixes attributes lazily.
     */
    fixesAttributesLazily: Swift.Bool
    /**
     * Invalidates attributes in the specified range.
     * @paramLabel in
     */
    invalidateAttributes(_in: Foundation._NSRange): void;
    /**
     * Ensures that attribute fixing occurs in the specified range.
     * @paramLabel in
     */
    ensureAttributesAreFixed(_in: Foundation._NSRange): void;
    /**
     * The observer for the text storage object.
     */
    textStorageObserver: UIKit.NSTextStorageObserving
    constructor();
    /**
     * @paramLabel url
     * @paramLabel options
     * @paramLabel documentAttributes
     */
    constructor(url: Foundation.URL, options: , documentAttributes: Swift.AutoreleasingUnsafeMutablePointer);
    /**
     * @paramLabel data
     * @paramLabel options
     * @paramLabel documentAttributes
     */
    constructor(data: Foundation.Data, options: , documentAttributes: Swift.AutoreleasingUnsafeMutablePointer);
    /**
     * @paramLabel fileURL
     * @paramLabel options
     * @paramLabel documentAttributes
     */
    constructor(fileURL: Foundation.URL, options: , documentAttributes: Swift.AutoreleasingUnsafeMutablePointer);
    /**
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * @paramLabel string
     * @paramLabel attributes
     */
    constructor(_string: Swift.String, attributes: );
    /**
     * @paramLabel attributedString
     */
    constructor(attributedString: Foundation.NSAttributedString);
    /**
     * A notification that posts before a text storage begins processing edits. 
     */
    static willProcessEditingNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts after a text storage finishes processing edits.
     */
    static didProcessEditingNotification: Foundation.NSNotification.Name
}