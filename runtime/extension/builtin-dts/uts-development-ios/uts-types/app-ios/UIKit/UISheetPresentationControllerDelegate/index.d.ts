import * as UIKit from 'UIKit';

/**
 * The interface that an object implements to respond to size changes in a sheet presentation controller.
 */
export interface UISheetPresentationControllerDelegate<UISheetPresentationControllerDelegate> extends UIAdaptivePresentationControllerDelegate, NSObjectProtocol{
    /**
     * Provides an opportunity to respond after the sheet presentation controller's selected detent changes.
     * @paramLabel _
     */
    sheetPresentationControllerDidChangeSelectedDetentIdentifier<UISheetPresentationControllerDelegate>(param1: UIKit.UISheetPresentationController): void;
}