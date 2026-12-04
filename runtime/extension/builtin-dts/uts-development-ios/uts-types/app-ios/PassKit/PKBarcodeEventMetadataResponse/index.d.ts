import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

export class PKBarcodeEventMetadataResponse extends ObjectiveC.NSObject{
    /**
     * @paramLabel paymentInformation
     */
    constructor(paymentInformation: Foundation.Data);
    paymentInformation: Foundation.Data
    constructor();
}