import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A representation of a smart card.
 */
export class TKSmartCard extends ObjectiveC.NSObject{
    /**
     * The slot in which the Smart Card is inserted.
     */
    slot: CryptoTokenKit.TKSmartCardSlot
    /**
     * Whether the Smart Card is valid and accessible from its slot.
     */
    isValid: Swift.Bool
    /**
     * The protocols allowed for communication with the Smart Card. 
 by default.
     */
    allowedProtocols: CryptoTokenKit.TKSmartCardProtocol
    /**
     * The protocol used for communication with the Smart Card. Returns 
 if no session is currently established.
     */
    currentProtocol: CryptoTokenKit.TKSmartCardProtocol
    /**
     * Whether sessions established for the Smart Card should be considered sensitive. 
 by default.
     */
    isSensitive: Swift.Bool
    /**
     * User-specified information. This property is automatically set to 
 if the Smart Card is removed or another 
 object begins a session.
     */
    context: any
    /**
     * Begins a session with the Smart Card.
     * @paramLabel reply
     */
    beginSession(reply: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Begins a session with the Smart Card.
     */
    beginSession(): Swift.Bool;
    /**
     * Transmits data in Application Protocol Data Unit (APDU) format to the Smart Card.
     * @paramLabel _
     * @paramLabel reply
     */
    transmit(param1: Foundation.Data, reply: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Transmits data in Application Protocol Data Unit (APDU) format to the Smart Card.
     * @paramLabel _
     */
    transmit(param1: Foundation.Data): Foundation.Data;
    /**
     * Completes any pending transmissions and ends the session to the Smart Card.
     */
    endSession(): void;
    /**
     * Creates and returns a new user interaction object for secure PIN verification using the Smart Card reader facilities.
     * @paramLabel _
     * @paramLabel apdu
     * @paramLabel pinByteOffset
     */
    userInteractionForSecurePINVerification(param1: CryptoTokenKit.TKSmartCardPINFormat, apdu: Foundation.Data, pinByteOffset: Swift.Int): CryptoTokenKit.TKSmartCardUserInteractionForSecurePINVerification;
    /**
     * Creates a new user interaction object for secure PIN change using the smart card reader facilities (typically a HW keypad).
     * @paramLabel _
     * @paramLabel apdu
     * @paramLabel currentPINByteOffset
     * @paramLabel newPINByteOffset
     */
    userInteractionForSecurePINChange(param1: CryptoTokenKit.TKSmartCardPINFormat, apdu: Foundation.Data, currentPINByteOffset: Swift.Int, newPINByteOffset: Swift.Int): CryptoTokenKit.TKSmartCardUserInteractionForSecurePINChange;
    constructor();
    /**
     * The CLA byte used for APDU transmission. 
 by default.
     */
    cla: Swift.UInt8
    /**
     * Whether to use extended length APDU.
     */
    useExtendedLength: Swift.Bool
    /**
     * Whether to use command chaining of APDU with a data field longer than 255 bytes.
     */
    useCommandChaining: Swift.Bool
    /**
     * Synchronously transmits an APDU command to the card and returns the response.
     * @paramLabel ins
     * @paramLabel p1
     * @paramLabel p2
     * @paramLabel data
     * @paramLabel le
     * @paramLabel reply
     */
    send(ins: Swift.UInt8, p1: Swift.UInt8, p2: Swift.UInt8, data: Foundation.Data, le: Swift.Int, reply: (param0: [Foundation.Data, Swift.UInt16, Error])=> void): void;
    /**
     * Synchronously transmits an APDU command to the card and returns the response.
     * @paramLabel ins
     * @paramLabel p1
     * @paramLabel p2
     * @paramLabel data
     * @paramLabel le
     */
    send(ins: Swift.UInt8, p1: Swift.UInt8, p2: Swift.UInt8, data: Foundation.Data, le: Swift.Int): [Swift.UInt16, Foundation.Data];
    /**
     * @paramLabel _
     */
    withSession<T>(param1: (param0: void)=> T): T;
}