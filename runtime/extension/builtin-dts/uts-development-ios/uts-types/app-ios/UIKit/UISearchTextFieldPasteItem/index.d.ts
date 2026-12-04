import * as UIKit from 'UIKit';

/**
 * A protocol that supports pasting tokens.
 */
export interface UISearchTextFieldPasteItem<UISearchTextFieldPasteItem> extends UITextPasteItem, NSObjectProtocol{
    /**
     * Sets a paste item’s search token from an item provider.
     * @paramLabel _
     */
    setSearchTokenResult<UISearchTextFieldPasteItem>(param1: UIKit.UISearchToken): void;
}