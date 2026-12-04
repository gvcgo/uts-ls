export * from "./Mode"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreNFC from 'CoreNFC';

/**
 * An object providing the configuration for a GET VAS DATA command.
 */
export class NFCVASCommandConfiguration extends ObjectiveC.NSObject{
    /**
     * A VAS protocol mode.
     */
    mode: CoreNFC.NFCVASCommandConfiguration.Mode
    /**
     * A type identifier for the Wallet Pass.
     */
    passTypeIdentifier: Swift.String
    /**
     * A merchant URL.
     */
    url: Foundation.URL
    /**
     * Creates a VAS command configuration object.
     * @paramLabel vasMode
     * @paramLabel passTypeIdentifier
     * @paramLabel url
     */
    constructor(vasMode: CoreNFC.NFCVASCommandConfiguration.Mode, passTypeIdentifier: Swift.String, url: Foundation.URL);
    /**
     * Creates a VAS command configuration object.
     */
    constructor();
}