import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as VisionKit from 'VisionKit';
import * as Swift from 'Swift';

/**
 * A delegate object that provides information about presenting a Live View interaction.
 */
export interface ImageAnalysisInteractionDelegate<ImageAnalysisInteractionDelegate>{
    /**
     * Handles when the user selects the Live Text button that highlights recognized items in the image.
     * @paramLabel _
     * @paramLabel shouldBeginAt
     * @paramLabel for
     */
    interaction<ImageAnalysisInteractionDelegate>(param1: VisionKit.ImageAnalysisInteraction, shouldBeginAt: CoreFoundation.CGPoint, _for: VisionKit.ImageAnalysisInteraction.InteractionTypes): Swift.Bool;
    /**
     * Returns the rectangle, in unit coordinate space, that contains the image within the view.
     * @paramLabel for
     */
    contentsRect<ImageAnalysisInteractionDelegate>(_for: VisionKit.ImageAnalysisInteraction): CoreFoundation.CGRect;
    /**
     * Returns the view that contains the image.
     * @paramLabel for
     */
    contentView<ImageAnalysisInteractionDelegate>(_for: VisionKit.ImageAnalysisInteraction): UIKit.UIView;
    /**
     * Returns the view controller that presents the interface objects.
     * @paramLabel for
     */
    presentingViewController<ImageAnalysisInteractionDelegate>(_for: VisionKit.ImageAnalysisInteraction): UIKit.UIViewController;
    /**
     * Handles when the user selects the Live Text button that highlights recognized items in the image.
     * @paramLabel _
     * @paramLabel liveTextButtonDidChangeToVisible
     */
    interaction<ImageAnalysisInteractionDelegate>(param1: VisionKit.ImageAnalysisInteraction, liveTextButtonDidChangeToVisible: Swift.Bool): void;
    /**
     * Handles when the user selects the Live Text button that highlights recognized items in the image.
     * @paramLabel _
     * @paramLabel highlightSelectedItemsDidChange
     */
    interaction<ImageAnalysisInteractionDelegate>(param1: VisionKit.ImageAnalysisInteraction, highlightSelectedItemsDidChange: Swift.Bool): void;
    /**
     * Handles when the user selects the Live Text button that highlights recognized items in the image.
     * @paramLabel _
     * @paramLabel shouldBeginAt
     * @paramLabel for
     */
    interaction<ImageAnalysisInteractionDelegate>(param1: VisionKit.ImageAnalysisInteraction, shouldBeginAt: CoreFoundation.CGPoint, _for: VisionKit.ImageAnalysisInteraction.InteractionTypes): Swift.Bool;
    /**
     * Returns the rectangle, in unit coordinate space, that contains the image within the view.
     * @paramLabel for
     */
    contentsRect<ImageAnalysisInteractionDelegate>(_for: VisionKit.ImageAnalysisInteraction): CoreFoundation.CGRect;
    /**
     * Returns the view that contains the image.
     * @paramLabel for
     */
    contentView<ImageAnalysisInteractionDelegate>(_for: VisionKit.ImageAnalysisInteraction): UIKit.UIView;
    /**
     * Returns the view controller that presents the interface objects.
     * @paramLabel for
     */
    presentingViewController<ImageAnalysisInteractionDelegate>(_for: VisionKit.ImageAnalysisInteraction): UIKit.UIViewController;
    /**
     * Handles when the user selects the Live Text button that highlights recognized items in the image.
     * @paramLabel _
     * @paramLabel liveTextButtonDidChangeToVisible
     */
    interaction<ImageAnalysisInteractionDelegate>(param1: VisionKit.ImageAnalysisInteraction, liveTextButtonDidChangeToVisible: Swift.Bool): void;
    /**
     * Handles when the user selects the Live Text button that highlights recognized items in the image.
     * @paramLabel _
     * @paramLabel highlightSelectedItemsDidChange
     */
    interaction<ImageAnalysisInteractionDelegate>(param1: VisionKit.ImageAnalysisInteraction, highlightSelectedItemsDidChange: Swift.Bool): void;
}