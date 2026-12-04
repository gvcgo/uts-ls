import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A context for resolving custom detent values.
 */
export interface UISheetPresentationControllerDetentResolutionContext<UISheetPresentationControllerDetentResolutionContext> extends NSObjectProtocol{
    /**
     * The trait collection of the sheet’s container view.
     */
    containerTraitCollection: UIKit.UITraitCollection
    /**
     * The maximum value of a detent.
     */
    maximumDetentValue: CoreGraphics.CGFloat
}