import * as Swift from 'Swift';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export interface MTROTAProviderDelegate<MTROTAProviderDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel params
     * @paramLabel completionHandler
     */
    handleQueryImage<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, params: Matter.MTROtaSoftwareUpdateProviderClusterQueryImageParams, completionHandler: (param0: [Matter.MTROtaSoftwareUpdateProviderClusterQueryImageResponseParams, Error])=> void): void;
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel params
     */
    handleQueryImage<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, params: Matter.MTROtaSoftwareUpdateProviderClusterQueryImageParams): Matter.MTROtaSoftwareUpdateProviderClusterQueryImageResponseParams;
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel params
     * @paramLabel completionHandler
     */
    handleApplyUpdateRequest<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, params: Matter.MTROtaSoftwareUpdateProviderClusterApplyUpdateRequestParams, completionHandler: (param0: [Matter.MTROtaSoftwareUpdateProviderClusterApplyUpdateResponseParams, Error])=> void): void;
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel params
     */
    handleApplyUpdateRequest<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, params: Matter.MTROtaSoftwareUpdateProviderClusterApplyUpdateRequestParams): Matter.MTROtaSoftwareUpdateProviderClusterApplyUpdateResponseParams;
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel params
     * @paramLabel completionHandler
     */
    handleNotifyUpdateApplied<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, params: Matter.MTROtaSoftwareUpdateProviderClusterNotifyUpdateAppliedParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel params
     */
    handleNotifyUpdateApplied<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, params: Matter.MTROtaSoftwareUpdateProviderClusterNotifyUpdateAppliedParams): void;
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel fileDesignator
     * @paramLabel offset
     * @paramLabel completionHandler
     */
    handleBDXTransferSessionBegin<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, fileDesignator: Swift.String, offset: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel fileDesignator
     * @paramLabel offset
     */
    handleBDXTransferSessionBegin<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, fileDesignator: Swift.String, offset: Foundation.NSNumber): Error;
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel error
     */
    handleBDXTransferSessionEnd<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, error: Error): void;
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel blockSize
     * @paramLabel blockIndex
     * @paramLabel bytesToSkip
     * @paramLabel completionHandler
     */
    handleBDXQuery<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, blockSize: Foundation.NSNumber, blockIndex: Foundation.NSNumber, bytesToSkip: Foundation.NSNumber, completionHandler: (param0: [Foundation.Data, Swift.Bool])=> void): void;
    /**
     * @paramLabel forNodeID
     * @paramLabel controller
     * @paramLabel blockSize
     * @paramLabel blockIndex
     * @paramLabel bytesToSkip
     */
    handleBDXQuery<MTROTAProviderDelegate>(forNodeID: Foundation.NSNumber, controller: Matter.MTRDeviceController, blockSize: Foundation.NSNumber, blockIndex: Foundation.NSNumber, bytesToSkip: Foundation.NSNumber): [Foundation.Data, Swift.Bool];
}