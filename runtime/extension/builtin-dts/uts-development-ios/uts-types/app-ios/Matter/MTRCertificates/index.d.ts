import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Security from 'Security';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRCertificates extends ObjectiveC.NSObject{
    /**
     * @paramLabel _
     * @paramLabel issuerId
     * @paramLabel fabricId
     */
    static generateRootCertificate(param1: Matter.MTRKeypair, issuerId: Foundation.NSNumber, fabricId: Foundation.NSNumber): Foundation.Data;
    /**
     * @paramLabel _
     * @paramLabel rootCertificate
     * @paramLabel intermediatePublicKey
     * @paramLabel issuerId
     * @paramLabel fabricId
     */
    static generateIntermediateCertificate(param1: Matter.MTRKeypair, rootCertificate: Foundation.Data, intermediatePublicKey: Security.SecKey, issuerId: Foundation.NSNumber, fabricId: Foundation.NSNumber): Foundation.Data;
    /**
     * @paramLabel _
     * @paramLabel signingCertificate
     * @paramLabel operationalPublicKey
     * @paramLabel fabricId
     * @paramLabel nodeId
     * @paramLabel caseAuthenticatedTags
     */
    static generateOperationalCertificate(param1: Matter.MTRKeypair, signingCertificate: Foundation.Data, operationalPublicKey: Security.SecKey, fabricId: Foundation.NSNumber, nodeId: Foundation.NSNumber, caseAuthenticatedTags: Foundation.NSNumber[]): Foundation.Data;
    /**
     * @paramLabel _
     * @paramLabel matchesCertificate
     */
    static keypair(param1: Matter.MTRKeypair, matchesCertificate: Foundation.Data): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel equalTo
     */
    static isCertificate(param1: Foundation.Data, equalTo: Foundation.Data): Swift.Bool;
    /**
     * @paramLabel _
     */
    static generateCertificateSigningRequest(param1: Matter.MTRKeypair): Foundation.Data;
    /**
     * @paramLabel _
     */
    static convertX509Certificate(param1: Foundation.Data): Foundation.Data;
    constructor();
}