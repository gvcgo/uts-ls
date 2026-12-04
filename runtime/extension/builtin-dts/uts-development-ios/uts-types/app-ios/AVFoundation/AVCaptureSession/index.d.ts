export * from "./Preset"
export * from "./InterruptionReason"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * An object that configures capture behavior and coordinates the flow of data from input devices to capture outputs.
 */
export class AVCaptureSession extends ObjectiveC.NSObject{
    /**
     * Determines whether you can configure a capture session with the specified preset.
     * @paramLabel _
     */
    canSetSessionPreset(param1: AVFoundation.AVCaptureSession.Preset): Swift.Bool;
    /**
     * A preset value that indicates the quality level or bit rate of the output.
     */
    sessionPreset: AVFoundation.AVCaptureSession.Preset
    /**
     * The inputs that provide media data to a capture session.
     */
    inputs: AVFoundation.AVCaptureInput[]
    /**
     * Determines whether you can add an input to a session.
     * @paramLabel _
     */
    canAddInput(param1: AVFoundation.AVCaptureInput): Swift.Bool;
    /**
     * Adds a capture input to the session.
     * @paramLabel _
     */
    addInput(param1: AVFoundation.AVCaptureInput): void;
    /**
     * Removes an input from the session.
     * @paramLabel _
     */
    removeInput(param1: AVFoundation.AVCaptureInput): void;
    /**
     * The output destinations to which a captures session sends its data.
     */
    outputs: AVFoundation.AVCaptureOutput[]
    /**
     * Determines whether you can add an output to a session.
     * @paramLabel _
     */
    canAddOutput(param1: AVFoundation.AVCaptureOutput): Swift.Bool;
    /**
     * Adds an output to the capture session.
     * @paramLabel _
     */
    addOutput(param1: AVFoundation.AVCaptureOutput): void;
    /**
     * Removes an output from a capture session.
     * @paramLabel _
     */
    removeOutput(param1: AVFoundation.AVCaptureOutput): void;
    /**
     * Adds a capture input to a session without forming any connections.
     * @paramLabel _
     */
    addInputWithNoConnections(param1: AVFoundation.AVCaptureInput): void;
    /**
     * Adds a capture output to the session without forming any connections.
     * @paramLabel _
     */
    addOutputWithNoConnections(param1: AVFoundation.AVCaptureOutput): void;
    /**
     * The connections between inputs and outputs that a capture session contains.
     */
    connections: AVFoundation.AVCaptureConnection[]
    /**
     * Determines whether a you can add a connection to a capture session.
     * @paramLabel _
     */
    canAddConnection(param1: AVFoundation.AVCaptureConnection): Swift.Bool;
    /**
     * Adds a connection to the capture session.
     * @paramLabel _
     */
    addConnection(param1: AVFoundation.AVCaptureConnection): void;
    /**
     * Removes a capture connection from the session.
     * @paramLabel _
     */
    removeConnection(param1: AVFoundation.AVCaptureConnection): void;
    /**
     * Marks the beginning of changes to a running capture session’s configuration to perform in a single atomic update.
     */
    beginConfiguration(): void;
    /**
     * Commits one or more changes to a running capture session’s configuration in a single atomic update.
     */
    commitConfiguration(): void;
    /**
     * A Boolean value that indicates whether the capture session is in a running state.
     */
    isRunning: Swift.Bool
    /**
     * A Boolean value that indicates whether the capture session is in an interrupted state.
     */
    isInterrupted: Swift.Bool
    /**
     * A Boolean value that indicates whether the capture session supports using the camera while multitasking.
     */
    isMultitaskingCameraAccessSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether the capture session enables access to the camera while multitasking.
     */
    isMultitaskingCameraAccessEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the capture session uses the app’s shared audio session.
     */
    usesApplicationAudioSession: Swift.Bool
    /**
     * A Boolean value that indicates whether the capture session automatically changes settings in the app’s shared audio session.
     */
    automaticallyConfiguresApplicationAudioSession: Swift.Bool
    /**
     * A Boolean value that specifies whether the session should automatically use wide-gamut color where available.
     */
    automaticallyConfiguresCaptureDeviceForWideColor: Swift.Bool
    /**
     * Starts the flow of data through the capture pipeline.
     */
    startRunning(): void;
    /**
     * Stops the flow of data through the capture pipeline.
     */
    stopRunning(): void;
    /**
     * A clock to use for output synchronization.
     */
    synchronizationClock: CoreMedia.CMClock
    /**
     * A clock object used for output synchronization.
     */
    masterClock: CoreMedia.CMClock
    /**
     * A value that indicates the percentage of the session’s available hardware budget in use.
     */
    hardwareCost: Swift.Float
    constructor();
}