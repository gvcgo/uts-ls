import * as Foundation from 'Foundation';
import * as Matter from 'Matter';
import * as Swift from 'Swift';

export interface MTRDeviceControllerServerProtocol<MTRDeviceControllerServerProtocol> extends NSObjectProtocol{
    /**
     * @paramLabel withFabricId
     * @paramLabel completion
     */
    getDeviceController<MTRDeviceControllerServerProtocol>(withFabricId: Swift.UInt64, completion: (param0: [any, Error])=> void): void;
    /**
     * @paramLabel withFabricId
     */
    deviceController<MTRDeviceControllerServerProtocol>(withFabricId: Swift.UInt64): any;
    /**
     * @paramLabel completion
     */
    getAnyDeviceController<MTRDeviceControllerServerProtocol>(completion: (param0: [any, Error])=> void): void;
    anyDeviceController<MTRDeviceControllerServerProtocol>(): any;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel params
     * @paramLabel completion
     */
    readAttribute<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, params: , completion: (param0: [any, Error])=> void): void;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel params
     */
    readAttribute<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, params: ): any;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel value
     * @paramLabel timedWriteTimeout
     * @paramLabel completion
     */
    writeAttribute<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, value: any, timedWriteTimeout: Foundation.NSNumber, completion: (param0: [any, Error])=> void): void;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel value
     * @paramLabel timedWriteTimeout
     */
    writeAttribute<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, value: any, timedWriteTimeout: Foundation.NSNumber): any;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel commandId
     * @paramLabel fields
     * @paramLabel timedInvokeTimeout
     * @paramLabel completion
     */
    invokeCommand<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, commandId: Foundation.NSNumber, fields: any, timedInvokeTimeout: Foundation.NSNumber, completion: (param0: [any, Error])=> void): void;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel commandId
     * @paramLabel fields
     * @paramLabel timedInvokeTimeout
     */
    invokeCommand<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, commandId: Foundation.NSNumber, fields: any, timedInvokeTimeout: Foundation.NSNumber): any;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel minInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel establishedHandler
     */
    subscribeAttribute<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, minInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: , establishedHandler: (param0: void)=> void): void;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel completion
     */
    stopReports<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, completion: (param0: void)=> void): void;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     */
    stopReports<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64): void;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel minInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel shouldCache
     * @paramLabel completion
     */
    subscribe<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, minInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: , shouldCache: Swift.Bool, completion: (param0: (Error))=> void): void;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel minInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel shouldCache
     */
    subscribe<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, minInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: , shouldCache: Swift.Bool): void;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel completion
     */
    readAttributeCache<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, completion: (param0: [any, Error])=> void): void;
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     */
    readAttributeCache<MTRDeviceControllerServerProtocol>(withController: any, nodeId: Swift.UInt64, endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber): any;
}