export * from "./JobTypes"
export * from "./CutterBehavior"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A printer on the network.  
 */
export class UIPrinter extends ObjectiveC.NSObject{
    /**
     * Creates and returns a printer with the specified location.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * The full address of the printer.
     */
    url: Foundation.URL
    /**
     * The human-readable printer name.
     */
    displayName: Swift.String
    /**
     * The human-readable text that describes the location of the printer.
     */
    displayLocation: Swift.String
    /**
     * The capabilities of the printer.
     */
    supportedJobTypes: UIKit.UIPrinter.JobTypes
    /**
     * A string that contains the manufacturer’s name and the model name of the printer.
     */
    makeAndModel: Swift.String
    /**
     * A Boolean value that indicates whether the printer supports color printing.
     */
    supportsColor: Swift.Bool
    /**
     * A Boolean value that indicates whether the printer supports printing on both sides of a sheet of paper.
     */
    supportsDuplex: Swift.Bool
    /**
     * Connects to the printer and gathers information about its capabilities. 
     * @paramLabel _
     */
    contactPrinter(param1: (param0: (Swift.Bool))=> void): void;
    /**
     * Connects to the printer and gathers information about its capabilities. 
     */
    contactPrinter(): Swift.Bool;
    /**
     * Creates and returns a printer with the specified location.
     */
    constructor();
}