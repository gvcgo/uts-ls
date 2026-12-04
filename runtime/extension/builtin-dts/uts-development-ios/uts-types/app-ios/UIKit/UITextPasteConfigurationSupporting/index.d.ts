import * as UIKit from 'UIKit';

/**
 * The interface for text-oriented responder objects to participate in the unified paste and drop system in iOS.
 */
export interface UITextPasteConfigurationSupporting<UITextPasteConfigurationSupporting> extends UIPasteConfigurationSupporting, NSObjectProtocol{
    /**
     * The text paste delegate that handles pasting and dropping of text, using item providers.
     */
    pasteDelegate: UIKit.UITextPasteDelegate
}