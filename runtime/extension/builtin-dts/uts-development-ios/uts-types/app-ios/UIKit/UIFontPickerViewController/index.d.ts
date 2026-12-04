export * from "./Configuration"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A view controller that manages the interface for selecting a font that the system provides or the user installs.
 */
export class UIFontPickerViewController extends UIKit.UIViewController{
    /**
     * Creates a controller for a font picker view.
     * @paramLabel configuration
     */
    constructor(configuration: UIKit.UIFontPickerViewController.Configuration);
    /**
     * Settings for fonts the font picker should offer to the user and how to display those fonts.
     */
    configuration: UIKit.UIFontPickerViewController.Configuration
    /**
     * The object that handles messages about the user’s interaction with a font picker.
     */
    delegate: UIKit.UIFontPickerViewControllerDelegate
    /**
     * Information about the font family or face selected by the user in the font picker.
     */
    selectedFontDescriptor: UIKit.UIFontDescriptor
    /**
     * Creates a controller for a font picker view.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a controller for a font picker view.
     */
    constructor();
}