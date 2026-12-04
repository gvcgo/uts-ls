import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterPressureMeasurement extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     */
    readAttributeMeasuredValue(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMinMeasuredValue(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxMeasuredValue(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTolerance(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeScaledValue(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMinScaledValue(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxScaledValue(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeScaledTolerance(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeScale(_with: Matter.MTRReadParams): ;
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