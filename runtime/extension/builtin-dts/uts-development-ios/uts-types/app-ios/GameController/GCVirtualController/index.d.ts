export * from "./ElementConfiguration"
export * from "./Configuration"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A software emulation of a real controller that you configure specifically for your game.
 */
export class GCVirtualController extends ObjectiveC.NSObject{
    /**
     * Creates a new virtual controller using the configuration you specify.
     * @paramLabel configuration
     */
    constructor(configuration: GameController.GCVirtualController.Configuration);
    /**
     * Connects the virtual controller to the device and displays it on the screen.
     * @paramLabel replyHandler
     */
    connect(replyHandler: (param0: (Error))=> void): void;
    /**
     * Connects the virtual controller to the device and displays it on the screen.
     */
    connect(): void;
    /**
     * Disconnects the virtual controller from the device and removes it from the screen.
     */
    disconnect(): void;
    /**
     * The underlying controller object that you use to access input elements.
     */
    controller: GameController.GCController
    /**
     * Changes the configuration for one of the virtual controller’s input elements.
     * @paramLabel forElement
     * @paramLabel configuration
     */
    updateConfiguration(forElement: Swift.String, configuration: (param0: (GameController.GCVirtualController.ElementConfiguration))=> GameController.GCVirtualController.ElementConfiguration): void;
}