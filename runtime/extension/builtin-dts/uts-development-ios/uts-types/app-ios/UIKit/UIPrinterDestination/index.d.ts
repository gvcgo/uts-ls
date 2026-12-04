import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A description of a single printer.
 */
export class UIPrinterDestination extends ObjectiveC.NSObject{
    /**
     * Creates a printer destination with the specified address.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * The address of the printer.
     */
    url: Foundation.URL
    /**
     * A human-readable string that displays the name of a printer.
     */
    displayName: Swift.String
    /**
     * A DNS TXT record to identify the printer.
     */
    txtRecord: Foundation.Data
    /**
     * Creates a printer destination with the specified address.
     */
    constructor();
}