import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that coordinates text formatting using the standard Mac font panel.
 */
export class UITextFormattingCoordinator extends ObjectiveC.NSObject{
    /**
     * The delegate of the text-formatting coordinator.
     */
    delegate: UIKit.UITextFormattingCoordinatorDelegate
    /**
     * A Boolean value that indicates whether the font panel is visible.
     */
    static isFontPanelVisible: Swift.Bool
    /**
     * Initializes and returns a new text-formatting coordinator for the specified window scene.
     * @paramLabel for
     */
    constructor(_for: UIKit.UIWindowScene);
    /**
     * Initializes and returns a new text-formatting coordinator for the specified window scene.
     * @paramLabel windowScene
     */
    constructor(windowScene: UIKit.UIWindowScene);
    /**
     * Configures the initial display state of the font panel with the attributes of the selected text.
     * @paramLabel _
     * @paramLabel isMultiple
     */
    setSelectedAttributes(param1: , isMultiple: Swift.Bool): void;
    /**
     * Toggles the visibility of the font panel.
     * @paramLabel _
     */
    static toggleFontPanel(param1: any): void;
}