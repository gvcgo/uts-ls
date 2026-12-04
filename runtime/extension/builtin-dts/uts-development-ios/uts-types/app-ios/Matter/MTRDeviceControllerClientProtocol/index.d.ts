import * as Matter from 'Matter';
import * as Swift from 'Swift';

export interface MTRDeviceControllerClientProtocol<MTRDeviceControllerClientProtocol> extends NSObjectProtocol{
    /**
     * @paramLabel withController
     * @paramLabel nodeId
     * @paramLabel values
     * @paramLabel error
     */
    handleReport<MTRDeviceControllerClientProtocol>(withController: any, nodeId: Swift.UInt64, values: any, error: Error): void;
}