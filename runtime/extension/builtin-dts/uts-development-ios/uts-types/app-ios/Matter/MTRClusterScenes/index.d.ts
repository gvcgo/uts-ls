import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterScenes extends Matter.MTRCluster{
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
    addScene(_with: Matter.MTRScenesClusterAddSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRScenesClusterAddSceneResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    addScene(_with: Matter.MTRScenesClusterAddSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRScenesClusterAddSceneResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    viewScene(_with: Matter.MTRScenesClusterViewSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRScenesClusterViewSceneResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    viewScene(_with: Matter.MTRScenesClusterViewSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRScenesClusterViewSceneResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    removeScene(_with: Matter.MTRScenesClusterRemoveSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRScenesClusterRemoveSceneResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    removeScene(_with: Matter.MTRScenesClusterRemoveSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRScenesClusterRemoveSceneResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    removeAllScenes(_with: Matter.MTRScenesClusterRemoveAllScenesParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRScenesClusterRemoveAllScenesResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    removeAllScenes(_with: Matter.MTRScenesClusterRemoveAllScenesParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRScenesClusterRemoveAllScenesResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    storeScene(_with: Matter.MTRScenesClusterStoreSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRScenesClusterStoreSceneResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    storeScene(_with: Matter.MTRScenesClusterStoreSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRScenesClusterStoreSceneResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    recallScene(_with: Matter.MTRScenesClusterRecallSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    recallScene(_with: Matter.MTRScenesClusterRecallSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    getSceneMembership(_with: Matter.MTRScenesClusterGetSceneMembershipParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRScenesClusterGetSceneMembershipResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    sceneMembership(_with: Matter.MTRScenesClusterGetSceneMembershipParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRScenesClusterGetSceneMembershipResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    enhancedAddScene(_with: Matter.MTRScenesClusterEnhancedAddSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRScenesClusterEnhancedAddSceneResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    enhancedAddScene(_with: Matter.MTRScenesClusterEnhancedAddSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRScenesClusterEnhancedAddSceneResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    enhancedViewScene(_with: Matter.MTRScenesClusterEnhancedViewSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRScenesClusterEnhancedViewSceneResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    enhancedViewScene(_with: Matter.MTRScenesClusterEnhancedViewSceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRScenesClusterEnhancedViewSceneResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    copyScene(_with: Matter.MTRScenesClusterCopySceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRScenesClusterCopySceneResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    copyScene(_with: Matter.MTRScenesClusterCopySceneParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRScenesClusterCopySceneResponseParams;
    /**
     * @paramLabel with
     */
    readAttributeSceneCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentScene(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentGroup(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSceneValid(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNameSupport(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLastConfiguredBy(_with: Matter.MTRReadParams): ;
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