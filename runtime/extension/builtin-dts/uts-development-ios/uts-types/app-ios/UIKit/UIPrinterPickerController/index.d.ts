import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view controller that displays the standard interface for selecting a printer.
 */
export class UIPrinterPickerController extends ObjectiveC.NSObject{
    /**
     * Creates and returns a printer picker with an initially selected printer object.
     * @paramLabel initiallySelectedPrinter
     */
    constructor(initiallySelectedPrinter: UIKit.UIPrinter);
    /**
     * The selected printer.
     */
    selectedPrinter: UIKit.UIPrinter
    /**
     * The delegate for the printer picker controller.
     */
    delegate: UIKit.UIPrinterPickerControllerDelegate
    /**
     * Presents the picker in a popover that anchors to a rectangle in the specified view.
     * @paramLabel animated
     * @paramLabel completionHandler
     */
    present(animated: Swift.Bool, completionHandler: (param0: [UIKit.UIPrinterPickerController, Swift.Bool, Error])=> void): Swift.Bool;
    /**
     * Presents the picker in a popover that anchors to a rectangle in the specified view.
     * @paramLabel from
     * @paramLabel in
     * @paramLabel animated
     * @paramLabel completionHandler
     */
    present(from: CoreFoundation.CGRect, _in: UIKit.UIView, animated: Swift.Bool, completionHandler: (param0: [UIKit.UIPrinterPickerController, Swift.Bool, Error])=> void): Swift.Bool;
    /**
     * Presents the picker in a popover that anchors to a rectangle in the specified view.
     * @paramLabel from
     * @paramLabel animated
     * @paramLabel completionHandler
     */
    present(from: UIKit.UIBarButtonItem, animated: Swift.Bool, completionHandler: (param0: [UIKit.UIPrinterPickerController, Swift.Bool, Error])=> void): Swift.Bool;
    /**
     * Dismisses the picker.
     * @paramLabel animated
     */
    dismiss(animated: Swift.Bool): void;
    /**
     * Creates and returns a printer picker with an initially selected printer object.
     */
    constructor();
}