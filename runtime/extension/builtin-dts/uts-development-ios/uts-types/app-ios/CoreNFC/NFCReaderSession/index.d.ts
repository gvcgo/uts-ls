import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';

/**
 * The abstract base class that represents a reader session for detecting NFC tags.
 */
export class NFCReaderSession extends ObjectiveC.NSObject{
    /**
     * The delegate of the reader session.
     */
    delegate: AnyObject
    /**
     * A Boolean value that determines whether the device supports NFC tag reading.
     */
    static readingAvailable: Swift.Bool
    /**
     * The queue on which the reader session delegate callbacks and completion block handlers are dispatched.
     */
    sessionQueue: Dispatch.DispatchQueue
}