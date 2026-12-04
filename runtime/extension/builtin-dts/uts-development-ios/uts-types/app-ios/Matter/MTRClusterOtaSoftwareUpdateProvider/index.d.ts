import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterOtaSoftwareUpdateProvider extends Matter.MTRCluster{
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
    queryImage(_with: Matter.MTROtaSoftwareUpdateProviderClusterQueryImageParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTROtaSoftwareUpdateProviderClusterQueryImageResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    queryImage(_with: Matter.MTROtaSoftwareUpdateProviderClusterQueryImageParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTROtaSoftwareUpdateProviderClusterQueryImageResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    applyUpdateRequest(_with: Matter.MTROtaSoftwareUpdateProviderClusterApplyUpdateRequestParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTROtaSoftwareUpdateProviderClusterApplyUpdateResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    applyUpdateRequest(_with: Matter.MTROtaSoftwareUpdateProviderClusterApplyUpdateRequestParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTROtaSoftwareUpdateProviderClusterApplyUpdateResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    notifyUpdateApplied(_with: Matter.MTROtaSoftwareUpdateProviderClusterNotifyUpdateAppliedParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    notifyUpdateApplied(_with: Matter.MTROtaSoftwareUpdateProviderClusterNotifyUpdateAppliedParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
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