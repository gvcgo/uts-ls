import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as PencilKit from 'PencilKit';

/**
 * A tool palette that displays a selection of drawing tools and colors for tools and colors that a user can choose from.
 */
export class PKToolPicker extends ObjectiveC.NSObject{
    /**
     * Adds the specified object to the list of objects to notify when the picker configuration changes.
     * @paramLabel _
     */
    addObserver(param1: PencilKit.PKToolPickerObserver): void;
    /**
     * Removes the specified object from the list of objects to notify when the picker configuration changes.
     * @paramLabel _
     */
    removeObserver(param1: PencilKit.PKToolPickerObserver): void;
    /**
     * Sets the visibility for the tool picker, based on when the specified responder object becomes active.
     * @paramLabel _
     * @paramLabel forFirstResponder
     */
    setVisible(param1: Swift.Bool, forFirstResponder: UIKit.UIResponder): void;
    /**
     * A Boolean value that indicates whether the ruler is visible on the canvas.
     */
    isRulerActive: Swift.Bool
    /**
     * A Boolean value that indicates whether the tool picker is currently visible.
     */
    isVisible: Swift.Bool
    /**
     * The name used to automatically save the tool picker’s state in the defaults system.
     */
    stateAutosaveName: Swift.String
    /**
     * Returns the portion of the specified view that the tool picker obscures.
     * @paramLabel in
     */
    frameObscured(_in: UIKit.UIView): CoreFoundation.CGRect;
    /**
     * The specific user interface style to apply to this tool picker.
     */
    overrideUserInterfaceStyle: UIKit.UIUserInterfaceStyle
    /**
     * The user interface style for this tool picker.
     */
    colorUserInterfaceStyle: UIKit.UIUserInterfaceStyle
    /**
     * A Boolean value that indicates whether the default drawing policy UI is visible.
     */
    showsDrawingPolicyControls: Swift.Bool
    /**
     * Returns the tool picker object to use for the specified window.
     * @paramLabel for
     */
    static shared(_for: UIKit.UIWindow): PencilKit.PKToolPicker;
    /**
     * Returns a new instance of a tool picker.
     */
    constructor();
    /**
     * The currently selected tool in this tool picker.
     */
    selectedTool: PencilKit.PKTool
}