import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A user interface that manages the printing of documents, images, and other printable content in iOS.  
 */
export class UIPrintInteractionController extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether the device supports printing.
     */
    static isPrintingAvailable: Swift.Bool
    /**
     * Returns a set of the Uniform Type Identifiers for the types of data that UIKit can print. 
     */
    static printableUTIs: Swift.Set<Swift.String>
    /**
     * Returns a Boolean value that indicates whether UIKit can print the file that the specified URL references.
     * @paramLabel _
     */
    static canPrint(param1: Foundation.URL): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether UIKit can print the file that the specified URL references.
     * @paramLabel _
     */
    static canPrint(param1: Foundation.Data): Swift.Bool;
    /**
     * The shared print-interaction controller object.
     */
    static shared: UIKit.UIPrintInteractionController
    /**
     * An object that encapsulates information about the print job.
     */
    printInfo: UIKit.UIPrintInfo
    /**
     * The delegate of the print-interaction controller.
     */
    delegate: UIKit.UIPrintInteractionControllerDelegate
    /**
     * A Boolean value that determines whether the printing options include a page-range control.
     */
    showsPageRange: Swift.Bool
    /**
     * A Boolean value that determines whether the printing options include the number of copies.
     */
    showsNumberOfCopies: Swift.Bool
    /**
     * A Boolean value that determines whether the paper selection menu displays.
     */
    showsPaperSelectionForLoadedPapers: Swift.Bool
    /**
     * A Boolean value that indicates whether the printing options include the paper-orientation control.
     */
    showsPaperOrientation: Swift.Bool
    /**
     * An object that represents the paper size and printing area for the print job.
     */
    printPaper: UIKit.UIPrintPaper
    /**
     * An object that draws pages of printable content when UIKit requests it.
     */
    printPageRenderer: UIKit.UIPrintPageRenderer
    /**
     * An object that lays out the content of pages according to the kind of content.
     */
    printFormatter: UIKit.UIPrintFormatter
    /**
     * A single ready-to-print object.
     */
    printingItem: any
    /**
     * An array of ready-to-print objects.
     */
    printingItems: any[]
    /**
     * Presents the iPad printing user interface in a popover view, optionally animating it from any area in a view.
     * @paramLabel animated
     * @paramLabel completionHandler
     */
    present(animated: Swift.Bool, completionHandler: (param0: [UIKit.UIPrintInteractionController, Swift.Bool, Error])=> void): Swift.Bool;
    /**
     * Presents the iPad printing user interface in a popover view, optionally animating it from any area in a view.
     * @paramLabel from
     * @paramLabel in
     * @paramLabel animated
     * @paramLabel completionHandler
     */
    present(from: CoreFoundation.CGRect, _in: UIKit.UIView, animated: Swift.Bool, completionHandler: (param0: [UIKit.UIPrintInteractionController, Swift.Bool, Error])=> void): Swift.Bool;
    /**
     * Presents the iPad printing user interface in a popover view, optionally animating it from any area in a view.
     * @paramLabel from
     * @paramLabel animated
     * @paramLabel completionHandler
     */
    present(from: UIKit.UIBarButtonItem, animated: Swift.Bool, completionHandler: (param0: [UIKit.UIPrintInteractionController, Swift.Bool, Error])=> void): Swift.Bool;
    /**
     * Prints directly to the specified printer.
     * @paramLabel to
     * @paramLabel completionHandler
     */
    print(to: UIKit.UIPrinter, completionHandler: (param0: [UIKit.UIPrintInteractionController, Swift.Bool, Error])=> void): Swift.Bool;
    /**
     * Dismisses the printing-options sheet or popover. 
     * @paramLabel animated
     */
    dismiss(animated: Swift.Bool): void;
    constructor();
}