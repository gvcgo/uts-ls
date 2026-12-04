import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * The base class for all framework layers.
 */
export class MLCLayer extends ObjectiveC.NSObject{
    /**
     * A unique number that identifies each layer.
     */
    layerID: Swift.Int
    /**
     * A string that helps identify this layer.
     */
    label: Swift.String
    /**
     * A Boolean that indicates whether you choose to debug the layer when executing a graph that includes it.
     */
    isDebuggingEnabled: Swift.Bool
    /**
     * Returns a Boolean that indicates whether instances of this layer accept source tensors for the data type and device that you specify.
     * @paramLabel _
     * @paramLabel on
     */
    static supportsDataType(param1: MLCompute.MLCDataType, on: MLCompute.MLCDevice): Swift.Bool;
    /**
     * A device type that indicates where the system executes the layer.
     */
    deviceType: MLCompute.MLCDeviceType
}