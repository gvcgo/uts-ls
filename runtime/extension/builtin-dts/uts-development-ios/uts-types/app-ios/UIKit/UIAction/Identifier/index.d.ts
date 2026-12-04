import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIAction{
    /**
     * A type that represents an action identifier.
     */
    export class Identifier{
        /**
         * Creates an action identifier from the specified string.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates an action identifier from the specified string.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * Identifies the action that pastes the current contents of the pasteboard into your app’s interface.
         */
        static paste: UIKit.UIAction.Identifier
        /**
         * Identifies the action that pastes the current contents of the pasteboard into your app’s interface using the text style of the target.
         */
        static pasteAndMatchStyle: UIKit.UIAction.Identifier
        /**
         * Identifies the action that pastes the current contents of the pasteboard into your app’s interface and navigates to the entity it references.
         */
        static pasteAndGo: UIKit.UIAction.Identifier
        /**
         * Identifies the action that pastes the current contents of the pasteboard into your app’s interface and performs a search.
         */
        static pasteAndSearch: UIKit.UIAction.Identifier
    }
}