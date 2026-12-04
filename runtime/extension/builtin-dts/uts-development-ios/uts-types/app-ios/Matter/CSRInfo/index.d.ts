import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class CSRInfo extends ObjectiveC.NSObject{
    nonce: Foundation.Data
    elements: Foundation.Data
    elementsSignature: Foundation.Data
    csr: Foundation.Data
    /**
     * @paramLabel nonce
     * @paramLabel elements
     * @paramLabel elementsSignature
     * @paramLabel csr
     */
    constructor(nonce: Foundation.Data, elements: Foundation.Data, elementsSignature: Foundation.Data, csr: Foundation.Data);
    constructor();
}