import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class PKBarcodeEventSignatureRequest extends ObjectiveC.NSObject{
    deviceAccountIdentifier: Swift.String
    transactionIdentifier: Swift.String
    barcodeIdentifier: Swift.String
    rawMerchantName: Swift.String
    merchantName: Swift.String
    transactionDate: Foundation.Date
    currencyCode: Swift.String
    amount: Foundation.NSNumber
    transactionStatus: Swift.String
    partialSignature: Foundation.Data
    constructor();
}