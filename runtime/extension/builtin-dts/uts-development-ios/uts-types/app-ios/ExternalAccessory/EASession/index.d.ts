import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ExternalAccessory from 'ExternalAccessory';

/**
 * The object you use to manage communications between your app and a connected hardware accessory.
 */
export class EASession extends ObjectiveC.NSObject{
    /**
     * Initializes the session for the specified accessory and protocol.
     * @paramLabel accessory
     * @paramLabel forProtocol
     */
    constructor(accessory: ExternalAccessory.EAAccessory, forProtocol: Swift.String);
    /**
     * The accessory attached to the session.
     */
    accessory: ExternalAccessory.EAAccessory
    /**
     * The protocol being used for communication with the accessory.
     */
    protocolString: Swift.String
    /**
     * The stream to use for receiving data from the accessory.
     */
    inputStream: Foundation.InputStream
    /**
     * The stream to use for sending data to the accessory.
     */
    outputStream: Foundation.OutputStream
    /**
     * Initializes the session for the specified accessory and protocol.
     */
    constructor();
}