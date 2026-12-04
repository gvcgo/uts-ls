import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class AttestationInfo extends ObjectiveC.NSObject{
    challenge: Foundation.Data
    nonce: Foundation.Data
    elements: Foundation.Data
    elementsSignature: Foundation.Data
    dac: Foundation.Data
    pai: Foundation.Data
    certificationDeclaration: Foundation.Data
    firmwareInfo: Foundation.Data
    /**
     * @paramLabel challenge
     * @paramLabel nonce
     * @paramLabel elements
     * @paramLabel elementsSignature
     * @paramLabel dac
     * @paramLabel pai
     * @paramLabel certificationDeclaration
     * @paramLabel firmwareInfo
     */
    constructor(challenge: Foundation.Data, nonce: Foundation.Data, elements: Foundation.Data, elementsSignature: Foundation.Data, dac: Foundation.Data, pai: Foundation.Data, certificationDeclaration: Foundation.Data, firmwareInfo: Foundation.Data);
    constructor();
}