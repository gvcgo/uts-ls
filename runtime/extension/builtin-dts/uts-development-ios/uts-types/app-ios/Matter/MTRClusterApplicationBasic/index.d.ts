import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterApplicationBasic extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     */
    readAttributeVendorName(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeVendorID(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeApplicationName(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeProductID(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeApplication(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeStatus(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeApplicationVersion(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAllowedVendorList(_with: Matter.MTRReadParams): ;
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