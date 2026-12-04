import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDeviceControllerStartupParams extends ObjectiveC.NSObject{
    nocSigner: Matter.MTRKeypair
    fabricId: Swift.UInt64
    ipk: Foundation.Data
    vendorId: Foundation.NSNumber
    nodeId: Foundation.NSNumber
    rootCertificate: Foundation.Data
    intermediateCertificate: Foundation.Data
    operationalCertificate: Foundation.Data
    operationalKeypair: Matter.MTRKeypair
    /**
     * @paramLabel signing
     * @paramLabel fabricId
     * @paramLabel ipk
     */
    constructor(signing: Matter.MTRKeypair, fabricId: Swift.UInt64, ipk: Foundation.Data);
    /**
     * @paramLabel operationalKeypair
     * @paramLabel operationalCertificate
     * @paramLabel intermediateCertificate
     * @paramLabel rootCertificate
     * @paramLabel ipk
     */
    constructor(operationalKeypair: Matter.MTRKeypair, operationalCertificate: Foundation.Data, intermediateCertificate: Foundation.Data, rootCertificate: Foundation.Data, ipk: Foundation.Data);
}