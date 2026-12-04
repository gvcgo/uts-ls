export * from "./VideoFormat"
export * from "./SceneReconstruction"
export * from "./WorldAlignment"
export * from "./FrameSemantics"

import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * The base object that contains information about how to configure an augmented reality session. 
 */
export class ARConfiguration extends ObjectiveC.NSObject{
    /**
     * A Boolean value indicating whether the current device supports this session configuration class.
     */
    static isSupported: Swift.Bool
    /**
     * The set of video capture formats available on the current device.
     */
    static supportedVideoFormats: ARKit.ARConfiguration.VideoFormat[]
    /**
     * A camera type, resolution, and frame rate for an AR session.
     */
    videoFormat: ARKit.ARConfiguration.VideoFormat
    /**
     * A value specifying how the session maps real-world device motion into a 3D scene coordinate system. 
     */
    worldAlignment: ARKit.ARConfiguration.WorldAlignment
    /**
     * A Boolean value specifying whether ARKit analyzes scene lighting in captured camera images.
     */
    isLightEstimationEnabled: Swift.Bool
    /**
     * A Boolean value that specifies whether to capture audio during the AR session.
     */
    providesAudioData: Swift.Bool
    /**
     * The set of active semantics on the frame.
     */
    frameSemantics: ARKit.ARConfiguration.FrameSemantics
    /**
     * Checks whether a particular feature is supported. 
     * @paramLabel _
     */
    static supportsFrameSemantics(param1: ARKit.ARConfiguration.FrameSemantics): Swift.Bool;
    static configurableCaptureDeviceForPrimaryCamera: AVFoundation.AVCaptureDevice
    static recommendedVideoFormatFor4KResolution: ARKit.ARConfiguration.VideoFormat
    static recommendedVideoFormatForHighResolutionFrameCapturing: ARKit.ARConfiguration.VideoFormat
    videoHDRAllowed: Swift.Bool
}