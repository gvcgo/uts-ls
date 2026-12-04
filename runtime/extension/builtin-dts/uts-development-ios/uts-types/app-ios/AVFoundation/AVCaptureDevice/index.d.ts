export * from "./SystemPressureState"
export * from "./LensStabilizationStatus"
export * from "./Format"
export * from "./DiscoverySession"
export * from "./SystemUserInterface"
export * from "./MicrophoneMode"
export * from "./CenterStageControlMode"
export * from "./WhiteBalanceTemperatureAndTintValues"
export * from "./WhiteBalanceChromaticityValues"
export * from "./WhiteBalanceGains"
export * from "./WhiteBalanceMode"
export * from "./ExposureMode"
export * from "./AutoFocusRangeRestriction"
export * from "./FocusMode"
export * from "./TorchMode"
export * from "./FlashMode"
export * from "./PrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions"
export * from "./PrimaryConstituentDeviceSwitchingBehavior"
export * from "./DeviceType"
export * from "./Position"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents a hardware or virtual capture device like a camera or microphone.
 */
export class AVCaptureDevice extends ObjectiveC.NSObject{
    /**
     * Returns all available capture devices on the system.
     */
    static devices(): AVFoundation.AVCaptureDevice[];
    /**
     * Returns all available capture devices on the system.
     * @paramLabel for
     */
    static devices(_for: AVFoundation.AVMediaType): AVFoundation.AVCaptureDevice[];
    /**
     * @paramLabel for
     */
    static default(_for: AVFoundation.AVMediaType): AVFoundation.AVCaptureDevice;
    /**
     * Creates an object that represents a device with the specified identifier.
     * @paramLabel uniqueID
     */
    constructor(uniqueID: Swift.String);
    /**
     * An identifier that uniquely identifies the device.
     */
    uniqueID: Swift.String
    /**
     * A model identifier for the device.
     */
    modelID: Swift.String
    /**
     * A localized device name for display in the user interface.
     */
    localizedName: Swift.String
    /**
     * A human-readable string for the manufacturer of the device.
     */
    manufacturer: Swift.String
    /**
     * Returns a Boolean value that indicates whether the device captures media of a particular type.
     * @paramLabel _
     */
    hasMediaType(param1: AVFoundation.AVMediaType): Swift.Bool;
    /**
     * Requests exclusive access to configure device hardware properties.
     */
    lockForConfiguration(): void;
    /**
     * Releases exclusive control over device hardware properties.
     */
    unlockForConfiguration(): void;
    /**
     * Returns a Boolean value that indicates whether you can use the device with capture session configured with the specified preset.
     * @paramLabel _
     */
    supportsSessionPreset(param1: AVFoundation.AVCaptureSession.Preset): Swift.Bool;
    /**
     * A Boolean value that indicates whether a device is currently connected to the system and available for use.
     */
    isConnected: Swift.Bool
    /**
     * A Boolean value that indicates whether the device is in a suspended state.
     */
    isSuspended: Swift.Bool
    /**
     * The capture formats a device supports.
     */
    formats: AVFoundation.AVCaptureDevice.Format[]
    /**
     * The capture format in use by the device.
     */
    activeFormat: AVFoundation.AVCaptureDevice.Format
    /**
     * The currently active minimum frame duration.
     */
    activeVideoMinFrameDuration: CoreMedia.CMTime
    /**
     * The currently active maximum frame duration.
     */
    activeVideoMaxFrameDuration: CoreMedia.CMTime
    /**
     * A constant that indicates to set the torch to its maximum level.
     */
    static maxAvailableTorchLevel: Swift.Float
    /**
     * A constant that represents the current lens position.
     */
    static currentLensPosition: Swift.Float
    /**
     * A special constant representing the current exposure duration setting.
     */
    static currentExposureDuration: CoreMedia.CMTime
    /**
     * A constant to indicate not to specify a new ISO value, and instead set it to its current value.
     */
    static currentISO: Swift.Float
    /**
     * A special constant that represents the current exposure bias value.
     */
    static currentExposureTargetBias: Swift.Float
    /**
     * A special constant representing the current white balance setting.
     */
    static currentWhiteBalanceGains: AVFoundation.AVCaptureDevice.WhiteBalanceGains
    /**
     * The physical position of the capture device hardware.
     */
    position: AVFoundation.AVCaptureDevice.Position
    /**
     * The type of device, such as a built-in microphone or wide-angle camera.
     */
    deviceType: AVFoundation.AVCaptureDevice.DeviceType
    /**
     * @paramLabel _
     * @paramLabel for
     * @paramLabel position
     */
    static default(param1: AVFoundation.AVCaptureDevice.DeviceType, _for: AVFoundation.AVMediaType, position: AVFoundation.AVCaptureDevice.Position): AVFoundation.AVCaptureDevice;
    /**
     * A value that indicates the capture device’s current system pressure state.
     */
    systemPressureState: AVFoundation.AVCaptureDevice.SystemPressureState
    /**
     * A Boolean value that indicates whether the device consists of two or more physical devices.
     */
    isVirtualDevice: Swift.Bool
    /**
     * An array of physical devices that make up a virtual device.
     */
    constituentDevices: AVFoundation.AVCaptureDevice[]
    /**
     * An array of video zoom factors at or above which a virtual device, such as the dual camera, may switch to its next constituent device.
     */
    virtualDeviceSwitchOverVideoZoomFactors: Foundation.NSNumber[]
    /**
     * Sets the switching behavior of the primary constituent device.
     * @paramLabel _
     * @paramLabel restrictedSwitchingBehaviorConditions
     */
    setPrimaryConstituentDeviceSwitchingBehavior(param1: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceSwitchingBehavior, restrictedSwitchingBehaviorConditions: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions): void;
    /**
     * The switching behavior for the primary constituent device.
     */
    primaryConstituentDeviceSwitchingBehavior: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceSwitchingBehavior
    /**
     * The conditions that restrict the primary constituent device’s switching behavior.
     */
    primaryConstituentDeviceRestrictedSwitchingBehaviorConditions: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions
    /**
     * The switching behavior of the active constituent device.
     */
    activePrimaryConstituentDeviceSwitchingBehavior: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceSwitchingBehavior
    /**
     * The conditions that restrict camera switching behavior for the active primary constituent device.
     */
    activePrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions: AVFoundation.AVCaptureDevice.PrimaryConstituentDeviceRestrictedSwitchingBehaviorConditions
    /**
     * A virtual device’s active primary constituent device.
     */
    activePrimaryConstituent: AVFoundation.AVCaptureDevice
    /**
     * The constituent devices available to select as a fallback for a longer focal length primary constituent device.
     */
    supportedFallbackPrimaryConstituentDevices: AVFoundation.AVCaptureDevice[]
    /**
     * The fallback devices to use when a constituent device with a longer focal length becomes limited by its light sensitivity or minimum focus distance.
     */
    fallbackPrimaryConstituentDevices: AVFoundation.AVCaptureDevice[]
    /**
     * A Boolean value that indicates whether the capture device has a flash.
     */
    hasFlash: Swift.Bool
    /**
     * A Boolean value that indicates whether the flash is currently available for use.
     */
    isFlashAvailable: Swift.Bool
    /**
     * A Boolean value that indicates whether the flash is currently active.
     */
    isFlashActive: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether the device supports the given flash mode.
     * @paramLabel _
     */
    isFlashModeSupported(param1: AVFoundation.AVCaptureDevice.FlashMode): Swift.Bool;
    /**
     * The device’s current flash mode.
     */
    flashMode: AVFoundation.AVCaptureDevice.FlashMode
    /**
     * A Boolean value that specifies whether the capture device has a torch.
     */
    hasTorch: Swift.Bool
    /**
     * A Boolean value that indicates whether the torch is currently available for use.
     */
    isTorchAvailable: Swift.Bool
    /**
     * A Boolean value that indicates whether the device’s torch is currently active.
     */
    isTorchActive: Swift.Bool
    /**
     * The current torch brightness level.
     */
    torchLevel: Swift.Float
    /**
     * Returns a Boolean value that indicates whether the device supports the specified torch mode.
     * @paramLabel _
     */
    isTorchModeSupported(param1: AVFoundation.AVCaptureDevice.TorchMode): Swift.Bool;
    /**
     * The current torch mode.
     */
    torchMode: AVFoundation.AVCaptureDevice.TorchMode
    /**
     * Sets the illumination level when in torch mode.
     * @paramLabel level
     */
    setTorchModeOn(level: Swift.Float): void;
    /**
     * Returns a Boolean value that indicates whether the device supports the specified focus mode.
     * @paramLabel _
     */
    isFocusModeSupported(param1: AVFoundation.AVCaptureDevice.FocusMode): Swift.Bool;
    /**
     * A Boolean value that indicates whether the device supports locking focus to a specific lens position.
     */
    isLockingFocusWithCustomLensPositionSupported: Swift.Bool
    /**
     * The capture device’s focus mode.
     */
    focusMode: AVFoundation.AVCaptureDevice.FocusMode
    /**
     * A Boolean value that indicates whether the device supports a point of interest for focus.
     */
    isFocusPointOfInterestSupported: Swift.Bool
    /**
     * The point of interest for focusing.
     */
    focusPointOfInterest: CoreFoundation.CGPoint
    /**
     * A Boolean value that indicates whether the device is currently adjusting its focus setting.
     */
    isAdjustingFocus: Swift.Bool
    /**
     * A Boolean value that indicates whether the device supports focus range restrictions.
     */
    isAutoFocusRangeRestrictionSupported: Swift.Bool
    /**
     * A value that controls the allowable range for automatic focusing.
     */
    autoFocusRangeRestriction: AVFoundation.AVCaptureDevice.AutoFocusRangeRestriction
    /**
     * A Boolean value that indicates whether the device supports smooth autofocus.
     */
    isSmoothAutoFocusSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether smooth autofocus is in an enabled state on the device.
     */
    isSmoothAutoFocusEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the device automatically adjusts face-driven autofocus.
     */
    automaticallyAdjustsFaceDrivenAutoFocusEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the device has face-driven autofocus enabled.
     */
    isFaceDrivenAutoFocusEnabled: Swift.Bool
    /**
     * The current focus position of the lens.
     */
    lensPosition: Swift.Float
    /**
     * Locks the lens position at the specified value, and sets the focus mode to a locked state.
     * @paramLabel lensPosition
     * @paramLabel completionHandler
     */
    setFocusModeLocked(lensPosition: Swift.Float, completionHandler: (param0: (CoreMedia.CMTime))=> void): void;
    /**
     * Locks the lens position at the specified value, and sets the focus mode to a locked state.
     * @paramLabel lensPosition
     */
    setFocusModeLocked(lensPosition: Swift.Float): CoreMedia.CMTime;
    /**
     * The capture device’s minimum focus distance in millimeters.
     */
    minimumFocusDistance: Swift.Int
    /**
     * Returns a Boolean value that indicates whether a device supports the specified exposure mode.
     * @paramLabel _
     */
    isExposureModeSupported(param1: AVFoundation.AVCaptureDevice.ExposureMode): Swift.Bool;
    /**
     * The exposure mode for the device.
     */
    exposureMode: AVFoundation.AVCaptureDevice.ExposureMode
    /**
     * A Boolean value that indicates whether the device supports a point of interest for exposure.
     */
    isExposurePointOfInterestSupported: Swift.Bool
    /**
     * The point of interest for exposure.
     */
    exposurePointOfInterest: CoreFoundation.CGPoint
    /**
     * A Boolean value that indicates whether the device automatically adjusts face-driven autoexposure.
     */
    automaticallyAdjustsFaceDrivenAutoExposureEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the device has face-driven autoexposure enabled.
     */
    isFaceDrivenAutoExposureEnabled: Swift.Bool
    /**
     * The maximum exposure duration, in seconds, defined in the autoexposure algorithm.
     */
    activeMaxExposureDuration: CoreMedia.CMTime
    /**
     * A Boolean value that indicates whether the device is currently adjusting its exposure setting.
     */
    isAdjustingExposure: Swift.Bool
    /**
     * The size of the lens diaphragm.
     */
    lensAperture: Swift.Float
    /**
     * The length of time over which exposure takes place.
     */
    exposureDuration: CoreMedia.CMTime
    /**
     * The current exposure ISO value.
     */
    iso: Swift.Float
    /**
     * Sets the exposure mode to a custom state, and locks exposure duration and ISO at explicit values.
     * @paramLabel duration
     * @paramLabel iso
     * @paramLabel completionHandler
     */
    setExposureModeCustom(duration: CoreMedia.CMTime, iso: Swift.Float, completionHandler: (param0: (CoreMedia.CMTime))=> void): void;
    /**
     * Sets the exposure mode to a custom state, and locks exposure duration and ISO at explicit values.
     * @paramLabel duration
     * @paramLabel iso
     */
    setExposureModeCustom(duration: CoreMedia.CMTime, iso: Swift.Float): CoreMedia.CMTime;
    /**
     * The metered exposure level’s offset from the target exposure value, in exposure value (EV) units.
     */
    exposureTargetOffset: Swift.Float
    /**
     * The bias to apply to the target exposure value, in exposure value (EV) units.
     */
    exposureTargetBias: Swift.Float
    /**
     * The minimum supported exposure bias, in exposure value (EV) units.
     */
    minExposureTargetBias: Swift.Float
    /**
     * The maximum supported exposure bias, in exposure value (EV) units.
     */
    maxExposureTargetBias: Swift.Float
    /**
     * Sets the bias to apply to the target exposure value.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setExposureTargetBias(param1: Swift.Float, completionHandler: (param0: (CoreMedia.CMTime))=> void): void;
    /**
     * Sets the bias to apply to the target exposure value.
     * @paramLabel _
     */
    setExposureTargetBias(param1: Swift.Float): CoreMedia.CMTime;
    /**
     * A Boolean value that indicates whether the device should use global tone mapping.
     */
    isGlobalToneMappingEnabled: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether the device supports the specified white balance mode.
     * @paramLabel _
     */
    isWhiteBalanceModeSupported(param1: AVFoundation.AVCaptureDevice.WhiteBalanceMode): Swift.Bool;
    /**
     * A Boolean value that indicates whether the device supports locking white balance to specific gain values.
     */
    isLockingWhiteBalanceWithCustomDeviceGainsSupported: Swift.Bool
    /**
     * The current white balance mode.
     */
    whiteBalanceMode: AVFoundation.AVCaptureDevice.WhiteBalanceMode
    /**
     * A Boolean value that indicates whether the device is currently adjusting the white balance.
     */
    isAdjustingWhiteBalance: Swift.Bool
    /**
     * The current device-specific RGB white balance gain values in use.
     */
    deviceWhiteBalanceGains: AVFoundation.AVCaptureDevice.WhiteBalanceGains
    /**
     * The current device-specific white balance values required for a neutral gray white point.
     */
    grayWorldDeviceWhiteBalanceGains: AVFoundation.AVCaptureDevice.WhiteBalanceGains
    /**
     * The maximum supported value to which you can set a color channel.
     */
    maxWhiteBalanceGain: Swift.Float
    /**
     * Sets the white balance to locked mode with the specified white balance gains.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    setWhiteBalanceModeLocked(_with: AVFoundation.AVCaptureDevice.WhiteBalanceGains, completionHandler: (param0: (CoreMedia.CMTime))=> void): void;
    /**
     * Sets the white balance to locked mode with the specified white balance gains.
     * @paramLabel with
     */
    setWhiteBalanceModeLocked(_with: AVFoundation.AVCaptureDevice.WhiteBalanceGains): CoreMedia.CMTime;
    /**
     * Converts device-specific white balance RGB gain values to device-independent chromaticity values.
     * @paramLabel for
     */
    chromaticityValues(_for: AVFoundation.AVCaptureDevice.WhiteBalanceGains): AVFoundation.AVCaptureDevice.WhiteBalanceChromaticityValues;
    /**
     * Converts device-independent temperature and tint values to device-specific white balance RGB gain values.
     * @paramLabel for
     */
    deviceWhiteBalanceGains(_for: AVFoundation.AVCaptureDevice.WhiteBalanceChromaticityValues): AVFoundation.AVCaptureDevice.WhiteBalanceGains;
    /**
     * Converts device-specific white balance RGB gain values to device-independent temperature and tint values.
     * @paramLabel for
     */
    temperatureAndTintValues(_for: AVFoundation.AVCaptureDevice.WhiteBalanceGains): AVFoundation.AVCaptureDevice.WhiteBalanceTemperatureAndTintValues;
    /**
     * Converts device-independent temperature and tint values to device-specific white balance RGB gain values.
     * @paramLabel for
     */
    deviceWhiteBalanceGains(_for: AVFoundation.AVCaptureDevice.WhiteBalanceTemperatureAndTintValues): AVFoundation.AVCaptureDevice.WhiteBalanceGains;
    /**
     * A Boolean value that indicates whether the device monitors the subject area for changes.
     */
    isSubjectAreaChangeMonitoringEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the capture device supports boosting images in low-light conditions.
     */
    isLowLightBoostSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether the capture device’s low light boost feature is in an enabled state.
     */
    isLowLightBoostEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the capture device automatically switches to low-light boost mode when necessary.
     */
    automaticallyEnablesLowLightBoostWhenAvailable: Swift.Bool
    /**
     * A value that controls the cropping and enlargement of images captured by the device.
     */
    videoZoomFactor: CoreGraphics.CGFloat
    /**
     * Begins a smooth transition from the current zoom factor to another.
     * @paramLabel toVideoZoomFactor
     * @paramLabel withRate
     */
    ramp(toVideoZoomFactor: CoreGraphics.CGFloat, withRate: Swift.Float): void;
    /**
     * A Boolean value that indicates whether a zoom transition is in progress.
     */
    isRampingVideoZoom: Swift.Bool
    /**
     * Smoothly ends a zoom transition in progress.
     */
    cancelVideoZoomRamp(): void;
    /**
     * The video zoom factor at which a dual camera device can automatically switch between cameras.
     */
    dualCameraSwitchOverVideoZoomFactor: CoreGraphics.CGFloat
    /**
     * Returns an authorization status that indicates whether the user grants the app permission to capture media of a particular type.
     * @paramLabel for
     */
    static authorizationStatus(_for: AVFoundation.AVMediaType): AVFoundation.AVAuthorizationStatus;
    /**
     * Requests the user’s permission to allow the app to capture media of a particular type.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    static requestAccess(_for: AVFoundation.AVMediaType, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Requests the user’s permission to allow the app to capture media of a particular type.
     * @paramLabel for
     */
    static requestAccess(_for: AVFoundation.AVMediaType): Swift.Bool;
    /**
     * A Boolean value that indicates whether the device automatically manages the state of high dynamic range (HDR) video streaming.
     */
    automaticallyAdjustsVideoHDREnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the device streams high dynamic range video buffers, also known as extended dynamic range (EDR).
     */
    isVideoHDREnabled: Swift.Bool
    /**
     * The currently active color space for capture.
     */
    activeColorSpace: AVFoundation.AVCaptureColorSpace
    /**
     * The currently active depth data format of the capture device.
     */
    activeDepthDataFormat: AVFoundation.AVCaptureDevice.Format
    /**
     * The minimum frame duration of depth data.
     */
    activeDepthDataMinFrameDuration: CoreMedia.CMTime
    /**
     * The minimum zoom factor allowed in the current capture configuration.
     */
    minAvailableVideoZoomFactor: CoreGraphics.CGFloat
    /**
     * The maximum zoom factor allowed in the current capture configuration.
     */
    maxAvailableVideoZoomFactor: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether this device supports geometric distortion correction.
     */
    isGeometricDistortionCorrectionSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether geometric distortion correction is enabled for this device.
     */
    isGeometricDistortionCorrectionEnabled: Swift.Bool
    /**
     * Returns the relative extrinsic matrix from one capture device to another.
     * @paramLabel from
     * @paramLabel to
     */
    static extrinsicMatrix(from: AVFoundation.AVCaptureDevice, to: AVFoundation.AVCaptureDevice): Foundation.Data;
    /**
     * A value that indicates the current mode of Center Stage control.
     */
    static centerStageControlMode: AVFoundation.AVCaptureDevice.CenterStageControlMode
    /**
     * A Boolean value that indicates whether a user or an app enabled Center Stage on a device.
     */
    static isCenterStageEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether Center Stage is active on a device.
     */
    isCenterStageActive: Swift.Bool
    /**
     * A Boolean value that indicates whether the user enabled the Portrait video effect in Control Center.
     */
    static isPortraitEffectEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the Portrait video effect is active on a device.
     */
    isPortraitEffectActive: Swift.Bool
    /**
     * A Boolean value that indicates whether the device is a Continuity Camera.
     */
    isContinuityCamera: Swift.Bool
    /**
     * A Desk View camera associated with a device.
     */
    companionDeskViewCamera: AVFoundation.AVCaptureDevice
    /**
     * The microphone mode that the user selects in Control Center.
     */
    static preferredMicrophoneMode: AVFoundation.AVCaptureDevice.MicrophoneMode
    /**
     * The device’s active microphone mode.
     */
    static activeMicrophoneMode: AVFoundation.AVCaptureDevice.MicrophoneMode
    /**
     * Displays the system’s user interface to configure video effects or microphone modes.
     * @paramLabel _
     */
    static showSystemUserInterface(param1: AVFoundation.AVCaptureDevice.SystemUserInterface): void;
    /**
     * A Boolean value that indicates whether a user enabled Studio Light on a device.
     */
    static isStudioLightEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether Studio Light is active on a device.
     */
    isStudioLightActive: Swift.Bool
}