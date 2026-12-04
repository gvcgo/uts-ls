import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterBasic extends Matter.MTRCluster{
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
    mfgSpecificPing(_with: Matter.MTRBasicClusterMfgSpecificPingParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    mfgSpecificPing(_with: Matter.MTRBasicClusterMfgSpecificPingParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    mfgSpecificPing(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    mfgSpecificPing(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     */
    readAttributeDataModelRevision(_with: Matter.MTRReadParams): ;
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
    readAttributeProductName(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeProductID(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNodeLabel(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeNodeLabel(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeNodeLabel(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeLocation(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeLocation(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeLocation(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeHardwareVersion(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeHardwareVersionString(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSoftwareVersion(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSoftwareVersionString(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeManufacturingDate(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePartNumber(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeProductURL(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeProductLabel(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSerialNumber(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLocalConfigDisabled(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     */
    writeAttributeLocalConfigDisabled(withValue: , expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel expectedValueInterval
     * @paramLabel params
     */
    writeAttributeLocalConfigDisabled(withValue: , expectedValueInterval: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel with
     */
    readAttributeReachable(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeUniqueID(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCapabilityMinima(_with: Matter.MTRReadParams): ;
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