import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The interface that determines whether a responder object supports paste configuration.
 */
export interface UIPasteConfigurationSupporting<UIPasteConfigurationSupporting> extends NSObjectProtocol{
    /**
     * The paste configuration associated with the responder object.
     */
    pasteConfiguration: UIKit.UIPasteConfiguration
    /**
     * Performs a paste operation on the responder object.
     * @paramLabel itemProviders
     */
    paste<UIPasteConfigurationSupporting>(itemProviders: Foundation.NSItemProvider[]): void;
    /**
     * Returns a Boolean value that determines whether the responder object can perform a paste operation using data provided by the item providers.
     * @paramLabel _
     */
    canPaste<UIPasteConfigurationSupporting>(param1: Foundation.NSItemProvider[]): Swift.Bool;
}