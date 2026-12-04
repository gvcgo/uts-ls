import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as CarKey from 'CarKey';

export class CarKeyRemoteControl{
    /**
     * @paramLabel delegate
     * @paramLabel subscriptionRange
     * @paramLabel with
     */
    static start(delegate: CarKey.CarKeyRemoteControlSessionDelegate, subscriptionRange: Swift.ClosedRange<Swift.Int>, _with: Dispatch.DispatchQueue): CarKey.CarKeyRemoteControlSession;
}