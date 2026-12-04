import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterKeypadInput extends Matter.MTRCluster{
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
    sendKey(_with: Matter.MTRKeypadInputClusterSendKeyParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRKeypadInputClusterSendKeyResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    sendKey(_with: Matter.MTRKeypadInputClusterSendKeyParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRKeypadInputClusterSendKeyResponseParams;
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