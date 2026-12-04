export * from "./Duplex"
export * from "./Orientation"
export * from "./OutputType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * Information about a print job that the system uses when it prints.
 */
export class UIPrintInfo extends ObjectiveC.NSObject{
    /**
     * Creates a print info object from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns a print-information object initialized with default values.
     */
    static printInfo(): UIKit.UIPrintInfo;
    /**
     * Creates a print info object from data in an unarchiver.
     * @paramLabel dictionary
     */
    constructor(dictionary: );
    /**
     * An identifier of the printer to use for the print job.
     */
    printerID: Swift.String
    /**
     * The name of the print job.
     */
    jobName: Swift.String
    /**
     * The kind of printable content.
     */
    outputType: UIKit.UIPrintInfo.OutputType
    /**
     * The orientation of the printed content, portrait or landscape.
     */
    orientation: UIKit.UIPrintInfo.Orientation
    /**
     * The duplex mode to use for the print job.
     */
    duplex: UIKit.UIPrintInfo.Duplex
    /**
     * A dictionary representation of a print-information object.
     */
    dictionaryRepresentation: 
    /**
     * Creates a print info object from data in an unarchiver.
     */
    constructor();
}