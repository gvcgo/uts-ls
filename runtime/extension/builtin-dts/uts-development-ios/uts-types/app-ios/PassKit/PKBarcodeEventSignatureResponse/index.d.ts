import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

export class PKBarcodeEventSignatureResponse extends ObjectiveC.NSObject{
    /**
     * @paramLabel signedData
     */
    constructor(signedData: Foundation.Data);
    signedData: Foundation.Data
    constructor();
}