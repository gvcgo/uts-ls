import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';

export class MTRControllerFactory extends ObjectiveC.NSObject{
    isRunning: Swift.Bool
    static sharedInstance(): MTRControllerFactory;
    /**
     * @paramLabel _
     */
    startup(param1: Matter.MTRControllerFactoryParams): Swift.Bool;
    shutdown(): void;
    /**
     * @paramLabel onExistingFabric
     */
    startController(onExistingFabric: Matter.MTRDeviceControllerStartupParams): Matter.MTRDeviceController;
    /**
     * @paramLabel onNewFabric
     */
    startController(onNewFabric: Matter.MTRDeviceControllerStartupParams): Matter.MTRDeviceController;
}