import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * An optional set of methods that the delegate of the shared print-interaction controller implements.
 */
export interface UIPrintInteractionControllerDelegate<UIPrintInteractionControllerDelegate> extends NSObjectProtocol{
    /**
     * Returns a parent view controller for managing the printing-options view.
     * @paramLabel _
     */
    printInteractionControllerParentViewController<UIPrintInteractionControllerDelegate>(param1: UIKit.UIPrintInteractionController): UIKit.UIViewController;
    /**
     * Asks the delegate for the cutter behavior for the print job.
     * @paramLabel _
     * @paramLabel choosePaper
     */
    printInteractionController<UIPrintInteractionControllerDelegate>(param1: UIKit.UIPrintInteractionController, choosePaper: UIKit.UIPrintPaper[]): UIKit.UIPrintPaper;
    /**
     * Tells the delegate that the device is about to display the printing-options user interface.
     * @paramLabel _
     */
    printInteractionControllerWillPresentPrinterOptions<UIPrintInteractionControllerDelegate>(param1: UIKit.UIPrintInteractionController): void;
    /**
     * Tells the delegate that the device has presented the printing-options user interface. 
     * @paramLabel _
     */
    printInteractionControllerDidPresentPrinterOptions<UIPrintInteractionControllerDelegate>(param1: UIKit.UIPrintInteractionController): void;
    /**
     * Tells the delegate that the device is about to dismiss the printing-options user interface. 
     * @paramLabel _
     */
    printInteractionControllerWillDismissPrinterOptions<UIPrintInteractionControllerDelegate>(param1: UIKit.UIPrintInteractionController): void;
    /**
     * Tells the delegate that the device is dismissing the printing-options user interface. 
     * @paramLabel _
     */
    printInteractionControllerDidDismissPrinterOptions<UIPrintInteractionControllerDelegate>(param1: UIKit.UIPrintInteractionController): void;
    /**
     * Tells the delegate that the print job is about to start. 
     * @paramLabel _
     */
    printInteractionControllerWillStartJob<UIPrintInteractionControllerDelegate>(param1: UIKit.UIPrintInteractionController): void;
    /**
     * Tells the delegate that the print job has ended. 
     * @paramLabel _
     */
    printInteractionControllerDidFinishJob<UIPrintInteractionControllerDelegate>(param1: UIKit.UIPrintInteractionController): void;
    /**
     * Asks the delegate for the cutter behavior for the print job.
     * @paramLabel _
     * @paramLabel cutLengthFor
     */
    printInteractionController<UIPrintInteractionControllerDelegate>(param1: UIKit.UIPrintInteractionController, cutLengthFor: UIKit.UIPrintPaper): CoreGraphics.CGFloat;
    /**
     * Asks the delegate for the cutter behavior for the print job.
     * @paramLabel _
     * @paramLabel chooseCutterBehavior
     */
    printInteractionController<UIPrintInteractionControllerDelegate>(param1: UIKit.UIPrintInteractionController, chooseCutterBehavior: any[]): UIKit.UIPrinter.CutterBehavior;
}