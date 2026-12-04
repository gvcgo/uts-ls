export * from "./Token"
export * from "./Options"
export * from "./UpdateEvent"
export * from "./Event"

import * as ProximityReader from 'ProximityReader';
import * as _Concurrency from '_Concurrency';
import * as Swift from 'Swift';

/**
 * An object you use to configure Tap to Pay on iPhone on the current device.
 */
export class PaymentCardReader{
    /**
     * A Boolean value that indicates whether this device supports Tap to Pay on iPhone.
     */
    static isSupported: Swift.Bool
    /**
     * A unique identifier for this object.
     */
    id: Swift.String
    /**
     * A stream of events you receive indicating the activities of the payment card reader.
     */
    events: _Concurrency.AsyncStream<ProximityReader.PaymentCardReader.Event>
    /**
     * Creates a payment card reader with the specified options.
     * @paramLabel options
     */
    constructor(options: ProximityReader.PaymentCardReader.Options);
    /**
     * Presents a sheet for the merchant to accept Tap to Pay on iPhone’s Terms and Conditions on a device.
     * @paramLabel using
     */
    linkAccount(using: ProximityReader.PaymentCardReader.Token): void;
    /**
     * Presents a sheet for the merchant to re-accept Tap to Pay on iPhone’s Terms and Conditions on a device using a different Apple ID.
     * @paramLabel using
     */
    relinkAccount(using: ProximityReader.PaymentCardReader.Token): void;
    /**
     * The unique identifier for this card reader.
     */
    readerIdentifier: Swift.String
    /**
     * Configures the pipeline for reading payment or loyalty cards.
     * @paramLabel using
     */
    prepare(using: ProximityReader.PaymentCardReader.Token): ProximityReader.PaymentCardReaderSession;
    /**
     * Configures the pipeline for reading payment or loyalty cards.
     * @paramLabel using
     * @paramLabel updateHandler
     */
    prepare(using: ProximityReader.PaymentCardReader.Token, updateHandler: (param0: (ProximityReader.PaymentCardReader.UpdateEvent))=> void): ProximityReader.PaymentCardReaderSession;
}