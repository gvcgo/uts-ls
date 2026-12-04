import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A set of methods for managing the presentation and dismissal of a printer picker interface.  
 */
export interface UIPrinterPickerControllerDelegate<UIPrinterPickerControllerDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate to provide the view controller to act as the parent of the printer picker.
     * @paramLabel _
     */
    printerPickerControllerParentViewController<UIPrinterPickerControllerDelegate>(param1: UIKit.UIPrinterPickerController): UIKit.UIViewController;
    /**
     * Asks the delegate if the specified printer should be included in the picker. 
     * @paramLabel _
     * @paramLabel shouldShow
     */
    printerPickerController<UIPrinterPickerControllerDelegate>(param1: UIKit.UIPrinterPickerController, shouldShow: UIKit.UIPrinter): Swift.Bool;
    /**
     * Tells the delegate that the printer picker is about to be displayed.
     * @paramLabel _
     */
    printerPickerControllerWillPresent<UIPrinterPickerControllerDelegate>(param1: UIKit.UIPrinterPickerController): void;
    /**
     * Tells the delegate that the printer picker was displayed and is now visible.
     * @paramLabel _
     */
    printerPickerControllerDidPresent<UIPrinterPickerControllerDelegate>(param1: UIKit.UIPrinterPickerController): void;
    /**
     * Tells the delegate that the printer picker is about to be dismissed.
     * @paramLabel _
     */
    printerPickerControllerWillDismiss<UIPrinterPickerControllerDelegate>(param1: UIKit.UIPrinterPickerController): void;
    /**
     * Tells the delegate that the printer picker was dismissed.
     * @paramLabel _
     */
    printerPickerControllerDidDismiss<UIPrinterPickerControllerDelegate>(param1: UIKit.UIPrinterPickerController): void;
    /**
     * Tells the delegate that a printer was selected. 
     * @paramLabel _
     */
    printerPickerControllerDidSelectPrinter<UIPrinterPickerControllerDelegate>(param1: UIKit.UIPrinterPickerController): void;
}