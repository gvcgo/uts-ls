import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterGroupKeyManagement extends Matter.MTRCluster{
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
    keySetWrite(_with: Matter.MTRGroupKeyManagementClusterKeySetWriteParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    keySetWrite(_with: Matter.MTRGroupKeyManagementClusterKeySetWriteParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    keySetRead(_with: Matter.MTRGroupKeyManagementClusterKeySetReadParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRGroupKeyManagementClusterKeySetReadResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    keySetRead(_with: Matter.MTRGroupKeyManagementClusterKeySetReadParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRGroupKeyManagementClusterKeySetReadResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    keySetRemove(_with: Matter.MTRGroupKeyManagementClusterKeySetRemoveParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    keySetRemove(_with: Matter.MTRGroupKeyManagementClusterKeySetRemoveParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    keySetReadAllIndices(_with: Matter.MTRGroupKeyManagementClusterKeySetReadAllIndicesParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRGroupKeyManagementClusterKeySetReadAllIndicesResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    keySetReadAllIndices(_with: Matter.MTRGroupKeyManagementClusterKeySetReadAllIndicesParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRGroupKeyManagementClusterKeySetReadAllIndicesResponseParams;
    /**
     * @paramLabel with
     */
    readAttributeGroupKeyMap(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeGroupKeyMap(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeGroupKeyMap(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeGroupTable(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxGroupsPerFabric(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMaxGroupKeysPerFabric(_with: Matter.MTRReadParams): ;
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