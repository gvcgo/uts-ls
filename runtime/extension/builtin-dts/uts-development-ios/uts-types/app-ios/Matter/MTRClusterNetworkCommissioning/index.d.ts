import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterNetworkCommissioning extends Matter.MTRCluster{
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
    scanNetworks(_with: Matter.MTRNetworkCommissioningClusterScanNetworksParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRNetworkCommissioningClusterScanNetworksResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    scanNetworks(_with: Matter.MTRNetworkCommissioningClusterScanNetworksParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRNetworkCommissioningClusterScanNetworksResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    addOrUpdateWiFiNetwork(_with: Matter.MTRNetworkCommissioningClusterAddOrUpdateWiFiNetworkParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRNetworkCommissioningClusterNetworkConfigResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    addOrUpdateWiFiNetwork(_with: Matter.MTRNetworkCommissioningClusterAddOrUpdateWiFiNetworkParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRNetworkCommissioningClusterNetworkConfigResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    addOrUpdateThreadNetwork(_with: Matter.MTRNetworkCommissioningClusterAddOrUpdateThreadNetworkParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRNetworkCommissioningClusterNetworkConfigResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    addOrUpdateThreadNetwork(_with: Matter.MTRNetworkCommissioningClusterAddOrUpdateThreadNetworkParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRNetworkCommissioningClusterNetworkConfigResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    removeNetwork(_with: Matter.MTRNetworkCommissioningClusterRemoveNetworkParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRNetworkCommissioningClusterNetworkConfigResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    removeNetwork(_with: Matter.MTRNetworkCommissioningClusterRemoveNetworkParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRNetworkCommissioningClusterNetworkConfigResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    connectNetwork(_with: Matter.MTRNetworkCommissioningClusterConnectNetworkParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRNetworkCommissioningClusterConnectNetworkResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    connectNetwork(_with: Matter.MTRNetworkCommissioningClusterConnectNetworkParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRNetworkCommissioningClusterConnectNetworkResponseParams;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    reorderNetwork(_with: Matter.MTRNetworkCommissioningClusterReorderNetworkParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: [Matter.MTRNetworkCommissioningClusterNetworkConfigResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    reorderNetwork(_with: Matter.MTRNetworkCommissioningClusterReorderNetworkParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): Matter.MTRNetworkCommissioningClusterNetworkConfigResponseParams;
    /**
     * @paramLabel with
     */
    readAttributeMaxNetworks(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNetworks(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeScanMaxTimeSeconds(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeConnectMaxTimeSeconds(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeInterfaceEnabled(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeInterfaceEnabled(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeInterfaceEnabled(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeLastNetworkingStatus(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLastNetworkID(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLastConnectErrorValue(_with: Matter.MTRReadParams): ;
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