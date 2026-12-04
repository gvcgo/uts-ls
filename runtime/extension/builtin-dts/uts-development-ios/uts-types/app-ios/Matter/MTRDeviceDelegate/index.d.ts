import * as Matter from 'Matter';

export interface MTRDeviceDelegate<MTRDeviceDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel stateChanged
     */
    device<MTRDeviceDelegate>(param1: Matter.MTRDevice, stateChanged: Matter.MTRDeviceState): void;
    /**
     * @paramLabel _
     * @paramLabel receivedAttributeReport
     */
    device<MTRDeviceDelegate>(param1: Matter.MTRDevice, receivedAttributeReport: []): void;
    /**
     * @paramLabel _
     * @paramLabel receivedEventReport
     */
    device<MTRDeviceDelegate>(param1: Matter.MTRDevice, receivedEventReport: []): void;
}