import * as PencilKit from 'PencilKit';

/**
 * An interface you use to detect when the user changes the selected tools and drawing characteristics of a tool picker object.
 */
export interface PKToolPickerObserver<PKToolPickerObserver> extends NSObjectProtocol{
    /**
     * Tells the observer that the user selected a new tool.
     * @paramLabel _
     */
    toolPickerSelectedToolDidChange<PKToolPickerObserver>(param1: PencilKit.PKToolPicker): void;
    /**
     * Tells the observer that the user showed or hid the ruler.
     * @paramLabel _
     */
    toolPickerIsRulerActiveDidChange<PKToolPickerObserver>(param1: PencilKit.PKToolPicker): void;
    /**
     * Tells the observer that the user showed or hid the tool picker.
     * @paramLabel _
     */
    toolPickerVisibilityDidChange<PKToolPickerObserver>(param1: PencilKit.PKToolPicker): void;
    /**
     * Tells the observer that area obscured by the tool picker changed.
     * @paramLabel _
     */
    toolPickerFramesObscuredDidChange<PKToolPickerObserver>(param1: PencilKit.PKToolPicker): void;
}