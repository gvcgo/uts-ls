import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An extension that locates and sets up a printer without a configuration profile.
 */
export class UIPrintServiceExtension extends ObjectiveC.NSObject{
    /**
     * Searches for a printer destination that matches the print-job attributes.
     * @paramLabel for
     */
    printerDestinations(_for: UIKit.UIPrintInfo): UIKit.UIPrinterDestination[];
    constructor();
}