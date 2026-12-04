export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that displays an alert message.
 */
export class UIAlertController extends UIKit.UIViewController{
    /**
     * Creates and returns a view controller for displaying an alert.
     * @paramLabel title
     * @paramLabel message
     * @paramLabel preferredStyle
     */
    constructor(title: Swift.String, message: Swift.String, preferredStyle: UIKit.UIAlertController.Style);
    /**
     * Attaches an action object to the alert or action sheet.
     * @paramLabel _
     */
    addAction(param1: UIKit.UIAlertAction): void;
    /**
     * The actions that the user can take in response to the alert or action sheet.
     */
    actions: UIKit.UIAlertAction[]
    /**
     * The preferred action for the user to take from an alert.
     */
    preferredAction: UIKit.UIAlertAction
    /**
     * Adds a text field to an alert.
     * @paramLabel configurationHandler
     */
    addTextField(configurationHandler: (param0: (UIKit.UITextField))=> void): void;
    /**
     * The array of text fields displayed by the alert.
     */
    textFields: UIKit.UITextField[]
    /**
     * The title of the alert.
     */
    title: Swift.String
    /**
     * Descriptive text that provides more details about the reason for the alert.
     */
    message: Swift.String
    /**
     * The style of the alert controller.
     */
    preferredStyle: UIKit.UIAlertController.Style
    /**
     * Indicates the severity of the alert.
     */
    severity: UIKit.UIAlertControllerSeverity
    /**
     * Creates and returns a view controller for displaying an alert.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates and returns a view controller for displaying an alert.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates and returns a view controller for displaying an alert.
     */
    constructor();
}