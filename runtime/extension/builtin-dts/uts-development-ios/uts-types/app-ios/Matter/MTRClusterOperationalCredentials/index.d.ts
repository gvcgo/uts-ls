import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterOperationalCredentials extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    attestationRequest(_with: Matter.MTROperationalCredentialsClusterAttestationRequestParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTROperationalCredentialsClusterAttestationResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    attestationRequest(_with: Matter.MTROperationalCredentialsClusterAttestationRequestParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTROperationalCredentialsClusterAttestationResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    certificateChainRequest(_with: Matter.MTROperationalCredentialsClusterCertificateChainRequestParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTROperationalCredentialsClusterCertificateChainResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    certificateChainRequest(_with: Matter.MTROperationalCredentialsClusterCertificateChainRequestParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTROperationalCredentialsClusterCertificateChainResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    csrRequest(_with: Matter.MTROperationalCredentialsClusterCSRRequestParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTROperationalCredentialsClusterCSRResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    csrRequest(_with: Matter.MTROperationalCredentialsClusterCSRRequestParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTROperationalCredentialsClusterCSRResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    addNOC(_with: Matter.MTROperationalCredentialsClusterAddNOCParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTROperationalCredentialsClusterNOCResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    addNOC(_with: Matter.MTROperationalCredentialsClusterAddNOCParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTROperationalCredentialsClusterNOCResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    updateNOC(_with: Matter.MTROperationalCredentialsClusterUpdateNOCParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTROperationalCredentialsClusterNOCResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    updateNOC(_with: Matter.MTROperationalCredentialsClusterUpdateNOCParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTROperationalCredentialsClusterNOCResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    updateFabricLabel(_with: Matter.MTROperationalCredentialsClusterUpdateFabricLabelParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTROperationalCredentialsClusterNOCResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    updateFabricLabel(_with: Matter.MTROperationalCredentialsClusterUpdateFabricLabelParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTROperationalCredentialsClusterNOCResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    removeFabric(_with: Matter.MTROperationalCredentialsClusterRemoveFabricParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTROperationalCredentialsClusterNOCResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    removeFabric(_with: Matter.MTROperationalCredentialsClusterRemoveFabricParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTROperationalCredentialsClusterNOCResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    addTrustedRootCertificate(_with: Matter.MTROperationalCredentialsClusterAddTrustedRootCertificateParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    addTrustedRootCertificate(_with: Matter.MTROperationalCredentialsClusterAddTrustedRootCertificateParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     */
    readAttributeNOCs(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeFabrics(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSupportedFabrics(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCommissionedFabrics(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTrustedRootCertificates(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentFabricIndex(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeGeneratedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcceptedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAttributeList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeFeatureMap(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeClusterRevision(_with: Matter.MTRReadParams): ;
}