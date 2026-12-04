import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

export class PKBarcodeEventMetadataRequest extends ObjectiveC.NSObject{
    deviceAccountIdentifier: Swift.String
    lastUsedBarcodeIdentifier: Swift.String
    constructor();
}