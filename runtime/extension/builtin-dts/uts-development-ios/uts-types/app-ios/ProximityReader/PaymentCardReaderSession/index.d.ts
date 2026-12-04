export * from "./PINToken"
export * from "./ReadError"
export * from "./Event"

import * as ProximityReader from 'ProximityReader';
import * as Swift from 'Swift';

/**
 * The object you use to start reading a contactless payment or loyalty card.
 */
export class PaymentCardReaderSession{
    /**
     * A unique identifier for this object.
     */
    id: Swift.String
    /**
     * Dismiss the sheet that prompts someone to present their card for reading.
     */
    cancelRead(): Swift.Bool;
    /**
     * Presents a sheet to read a contactless payment card for a purchase or
 
a refund, and returns the encrypted card data.
     * @paramLabel _
     */
    readPaymentCard(param1: ProximityReader.PaymentCardTransactionRequest): ProximityReader.PaymentCardReadResult;
    /**
     * Presents a sheet to read a contactless payment card for a purchase or
 
a refund, and returns the encrypted card data.
     * @paramLabel _
     * @paramLabel eventHandler
     */
    readPaymentCard(param1: ProximityReader.PaymentCardTransactionRequest, eventHandler: (param0: (ProximityReader.PaymentCardReaderSession.Event))=> void): ProximityReader.PaymentCardReadResult;
    /**
     * Presents a sheet to read a contactless payment card for a purchase or
 
a refund, and returns the encrypted card data.
     * @paramLabel _
     */
    readPaymentCard(param1: ProximityReader.PaymentCardVerificationRequest): ProximityReader.PaymentCardReadResult;
    /**
     * Presents a sheet to read a contactless payment card for a purchase or
 
a refund, and returns the encrypted card data.
     * @paramLabel _
     * @paramLabel eventHandler
     */
    readPaymentCard(param1: ProximityReader.PaymentCardVerificationRequest, eventHandler: (param0: (ProximityReader.PaymentCardReaderSession.Event))=> void): ProximityReader.PaymentCardReadResult;
    /**
     * Presents a sheet to read a loyalty card for Value Added Services (VAS), and returns the loyalty card data.
     * @paramLabel _
     */
    readVAS(param1: ProximityReader.VASRequest): ProximityReader.VASReadResult;
    /**
     * Presents a sheet to read a loyalty card for Value Added Services (VAS), and returns the loyalty card data.
     * @paramLabel _
     * @paramLabel eventHandler
     */
    readVAS(param1: ProximityReader.VASRequest, eventHandler: (param0: (ProximityReader.PaymentCardReaderSession.Event))=> void): ProximityReader.VASReadResult;
    /**
     * Presents a sheet to read a contactless payment card for a purchase or
 
a refund, and returns the encrypted card data.
     * @paramLabel _
     * @paramLabel vasRequest
     * @paramLabel stopOnVASResult
     */
    readPaymentCard(param1: ProximityReader.PaymentCardTransactionRequest, vasRequest: ProximityReader.VASRequest, stopOnVASResult: Swift.Bool): [ProximityReader.PaymentCardReadResult, ProximityReader.VASReadResult];
    /**
     * Presents a sheet to read a contactless payment card for a purchase or
 
a refund, and returns the encrypted card data.
     * @paramLabel _
     * @paramLabel vasRequest
     * @paramLabel stopOnVASResult
     * @paramLabel eventHandler
     */
    readPaymentCard(param1: ProximityReader.PaymentCardTransactionRequest, vasRequest: ProximityReader.VASRequest, stopOnVASResult: Swift.Bool, eventHandler: (param0: (ProximityReader.PaymentCardReaderSession.Event))=> void): [ProximityReader.PaymentCardReadResult, ProximityReader.VASReadResult];
    /**
     * Presents a sheet to capture the PIN when required by the payment card issuer,
 
and returns the previously encrypted card data including newly captured PIN data.
     * @paramLabel using
     * @paramLabel cardReaderTransactionID
     */
    capturePIN(using: ProximityReader.PaymentCardReaderSession.PINToken, cardReaderTransactionID: Swift.String): ProximityReader.PaymentCardReadResult;
}