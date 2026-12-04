import * as UIKit from 'UIKit';

/**
 * The methods that delegates of text-formatting coordinators implement to apply font panel settings to the currently selected text.
 */
export interface UITextFormattingCoordinatorDelegate<UITextFormattingCoordinatorDelegate> extends NSObjectProtocol{
    /**
     * Applies the current font panel settings to the selected text.
     * @paramLabel conversionHandler
     */
    updateTextAttributes<UITextFormattingCoordinatorDelegate>(conversionHandler: (param0: ())=> ): void;
}