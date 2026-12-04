export * from "./InteractionTypes"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as VisionKit from 'VisionKit';
import * as UIKit from 'UIKit';

/**
 * A Live Text interaction for a view that contains an image.
 */
export class ImageAnalysisInteraction extends ObjectiveC.NSObject{
    /**
     * The view that uses this interaction.
     */
    view: UIKit.UIView
    /**
     * Creates an interaction for Live Text actions with the specified delegate.
     */
    constructor();
    /**
     * The delegate that handles the interaction callbacks.
     */
    delegate: VisionKit.ImageAnalysisInteractionDelegate
    /**
     * Creates an interaction for Live Text actions with the specified delegate.
     * @paramLabel _
     */
    constructor(param1: VisionKit.ImageAnalysisInteractionDelegate);
    /**
     * The results of analyzing an image for items that the user can interact with.
     */
    analysis: VisionKit.ImageAnalysis
    /**
     * Performs an action before the view adds or removes the interaction from its interaction array.
     * @paramLabel to
     */
    willMove(to: UIKit.UIView): void;
    /**
     * Performs an action after the view adds or removes the interaction from its interaction array.
     * @paramLabel to
     */
    didMove(to: UIKit.UIView): void;
    /**
     * The types of interactions that the user can perform with the image.
     */
    preferredInteractionTypes: VisionKit.ImageAnalysisInteraction.InteractionTypes
    /**
     * The types of interactions that the user actively performs.
     */
    activeInteractionTypes: VisionKit.ImageAnalysisInteraction.InteractionTypes
    /**
     * A Boolean value that indicates whether the interaction highlights actionable text or data the analyzer detects in text.
     */
    selectableItemsHighlighted: Swift.Bool
    /**
     * A Boolean value that indicates whether users can press and hold text to activate data detectors.
     */
    allowLongPressForDataDetectorsInTextMode: Swift.Bool
    /**
     * A Boolean value that indicates whether the user selects text in the image.
     */
    hasActiveTextSelection: Swift.Bool
    /**
     * Removes the user’s text selection from the interface.
     */
    resetTextSelection(): void;
    /**
     * Informs the view that contains the image when the layout changes and the view needs to redisplay its content.
     */
    setContentsRectNeedsUpdate(): void;
    /**
     * A rectangle, in unit coordinate space, that describes the content area of the interaction.
     */
    contentsRect: CoreFoundation.CGRect
    /**
     * Returns a Boolean value that indicates whether active text, data detectors, or supplementary interface objects exist at the specified point.
     * @paramLabel at
     */
    hasInteractiveItem(at: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether active text exists at the specified point.
     * @paramLabel at
     */
    hasText(at: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the analysis detects data at the specified point.
     * @paramLabel at
     */
    hasDataDetector(at: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether supplementary interface objects exist at the specified point.
     * @paramLabel at
     */
    hasSupplementaryInterface(at: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the analysis finds text at the specified point.
     * @paramLabel at
     */
    analysisHasText(at: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * A Boolean value that indicates whether the Live Text button appears.
     */
    liveTextButtonVisible: Swift.Bool
    /**
     * A Boolean value that indicates whether the view hides supplementary interface objects.
     */
    isSupplementaryInterfaceHidden: Swift.Bool
    /**
     * Hides or shows supplementary interface objects, such as the Live Action button and Quick Actions, depending on the item type.
     * @paramLabel _
     * @paramLabel animated
     */
    setSupplementaryInterfaceHidden(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * The distances the edges of content are inset from the supplementary interface.
     */
    supplementaryInterfaceContentInsets: UIKit.UIEdgeInsets
    /**
     * The font to use for the supplementary interface.
     */
    supplementaryInterfaceFont: UIKit.UIFont
}