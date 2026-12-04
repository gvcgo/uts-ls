import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object you use to capture Metal command data in your app.
 */
export class MTLCaptureManager extends ObjectiveC.NSObject{
    /**
     * Provides the shared capture manager for your Metal app.
     */
    static shared(): Metal.MTLCaptureManager;
    /**
     * Creates a capture scope for commands submitted to a specific command queue.
     * @paramLabel device
     */
    makeCaptureScope(device: Metal.MTLDevice): Metal.MTLCaptureScope;
    /**
     * Creates a capture scope for commands submitted to a specific command queue.
     * @paramLabel commandQueue
     */
    makeCaptureScope(commandQueue: Metal.MTLCommandQueue): Metal.MTLCaptureScope;
    /**
     * Checks to see whether a particular capture destination is supported.
     * @paramLabel _
     */
    supportsDestination(param1: Metal.MTLCaptureDestination): Swift.Bool;
    /**
     * Starts capturing any of your app’s Metal commands that are in the specified capture scope.
     * @paramLabel with
     */
    startCapture(_with: Metal.MTLCaptureDescriptor): void;
    /**
     * Starts capturing any of your app’s Metal commands that are in the specified capture scope.
     * @paramLabel device
     */
    startCapture(device: Metal.MTLDevice): void;
    /**
     * Starts capturing any of your app’s Metal commands that are in the specified capture scope.
     * @paramLabel commandQueue
     */
    startCapture(commandQueue: Metal.MTLCommandQueue): void;
    /**
     * Starts capturing any of your app’s Metal commands that are in the specified capture scope.
     * @paramLabel scope
     */
    startCapture(scope: Metal.MTLCaptureScope): void;
    /**
     * Stops capturing Metal commands.
     */
    stopCapture(): void;
    /**
     * The capture scope to use when a capture is initiated in Xcode.
     */
    defaultCaptureScope: Metal.MTLCaptureScope
    /**
     * A Boolean value that indicates whether Metal commands are being captured.
     */
    isCapturing: Swift.Bool
}