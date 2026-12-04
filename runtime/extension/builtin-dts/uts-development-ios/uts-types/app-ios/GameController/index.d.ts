export * from "./GCButtonElementName"
export * from "./GCSwitchElementName"
export * from "./GCDirectionPadElementName"
export * from "./GCAxisElementName"
export * from "./GCPhysicalInputElementName"
export * from "./GCPhysicalInputElementCollection"
export * from "./GCXboxGamepad"
export * from "./GCVirtualController"
export * from "./GCTouchedStateInput"
export * from "./GCSwitchPositionInput"
export * from "./GCSwitchElement"
export * from "./GCRotationRate"
export * from "./GCRelativeInput"
export * from "./GCQuaternion"
export * from "./GCPressedStateInput"
export * from "./GCPhysicalInputProfile"
export * from "./GCPhysicalInputElement"
export * from "./GCMouseInput"
export * from "./GCMouse"
export * from "./GCMotion"
export * from "./GCMicroGamepadSnapshotDataVersion"
export * from "./GCMicroGamepadSnapshotData"
export * from "./GCMicroGamepadSnapshot"
export * from "./GCMicroGamepadSnapShotDataV100"
export * from "./GCMicroGamepad"
export * from "./GCLinearInput"
export * from "./GCKeyboardInput"
export * from "./GCKeyboard"
export * from "./GCKeyCode"
export * from "./GCHapticsLocality"
export * from "./GCGamepadSnapshot"
export * from "./GCGamepadSnapShotDataV100"
export * from "./GCGamepad"
export * from "./GCExtendedGamepadSnapshotDataVersion"
export * from "./GCExtendedGamepadSnapshotData"
export * from "./GCExtendedGamepadSnapshot"
export * from "./GCExtendedGamepadSnapShotDataV100"
export * from "./GCExtendedGamepad"
export * from "./GCEventViewController"
export * from "./GCEulerAngles"
export * from "./GCDualShockGamepad"
export * from "./GCDualSenseGamepad"
export * from "./GCDualSenseAdaptiveTrigger"
export * from "./GCDirectionalGamepad"
export * from "./GCDirectionPadElement"
export * from "./GCDevicePhysicalInputStateDiff"
export * from "./GCDevicePhysicalInputState"
export * from "./GCDevicePhysicalInputElementChange"
export * from "./GCDevicePhysicalInput"
export * from "./GCDeviceLight"
export * from "./GCDeviceHaptics"
export * from "./GCDeviceCursor"
export * from "./GCDeviceBattery"
export * from "./GCDevice"
export * from "./GCControllerTouchpad"
export * from "./GCControllerPlayerIndex"
export * from "./GCControllerElement"
export * from "./GCControllerDirectionPad"
export * from "./GCControllerButtonInput"
export * from "./GCControllerAxisInput"
export * from "./GCController"
export * from "./GCColor"
export * from "./GCButtonElement"
export * from "./GCAxisInput"
export * from "./GCAxisElement"
export * from "./GCAcceleration"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

export var GCCurrentExtendedGamepadSnapshotDataVersion: GameController.GCExtendedGamepadSnapshotDataVersion
export var GCCurrentMicroGamepadSnapshotDataVersion: GameController.GCMicroGamepadSnapshotDataVersion
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GCExtendedGamepadSnapShotDataV100FromNSData(param1: Swift.UnsafeMutablePointer<GameController.GCExtendedGamepadSnapShotDataV100>, param2: Foundation.Data): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GCExtendedGamepadSnapshotDataFromNSData(param1: Swift.UnsafeMutablePointer<GameController.GCExtendedGamepadSnapshotData>, param2: Foundation.Data): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GCGamepadSnapShotDataV100FromNSData(param1: Swift.UnsafeMutablePointer<GameController.GCGamepadSnapShotDataV100>, param2: Foundation.Data): Swift.Bool;
export var GCHapticDurationInfinite: Swift.Float
export var GCInputDirectionalCardinalDpad: Swift.String
export var GCInputDirectionalCenterButton: Swift.String
export var GCInputDirectionalDpad: Swift.String
export var GCInputDirectionalTouchSurfaceButton: Swift.String
export var GCInputMicroGamepadButtonA: Swift.String
export var GCInputMicroGamepadButtonMenu: Swift.String
export var GCInputMicroGamepadButtonX: Swift.String
export var GCInputMicroGamepadDpad: Swift.String
export var GCKeyA: Swift.String
export var GCKeyApplication: Swift.String
export var GCKeyB: Swift.String
export var GCKeyBackslash: Swift.String
export var GCKeyC: Swift.String
export var GCKeyCapsLock: Swift.String
export var GCKeyCloseBracket: Swift.String
export var GCKeyComma: Swift.String
export var GCKeyD: Swift.String
export var GCKeyDeleteForward: Swift.String
export var GCKeyDeleteOrBackspace: Swift.String
export var GCKeyDownArrow: Swift.String
export var GCKeyE: Swift.String
export var GCKeyEight: Swift.String
export var GCKeyEnd: Swift.String
export var GCKeyEqualSign: Swift.String
export var GCKeyEscape: Swift.String
export var GCKeyF: Swift.String
export var GCKeyF1: Swift.String
export var GCKeyF10: Swift.String
export var GCKeyF11: Swift.String
export var GCKeyF12: Swift.String
export var GCKeyF13: Swift.String
export var GCKeyF14: Swift.String
export var GCKeyF15: Swift.String
export var GCKeyF16: Swift.String
export var GCKeyF17: Swift.String
export var GCKeyF18: Swift.String
export var GCKeyF19: Swift.String
export var GCKeyF2: Swift.String
export var GCKeyF20: Swift.String
export var GCKeyF3: Swift.String
export var GCKeyF4: Swift.String
export var GCKeyF5: Swift.String
export var GCKeyF6: Swift.String
export var GCKeyF7: Swift.String
export var GCKeyF8: Swift.String
export var GCKeyF9: Swift.String
export var GCKeyFive: Swift.String
export var GCKeyFour: Swift.String
export var GCKeyG: Swift.String
export var GCKeyGraveAccentAndTilde: Swift.String
export var GCKeyH: Swift.String
export var GCKeyHome: Swift.String
export var GCKeyHyphen: Swift.String
export var GCKeyI: Swift.String
export var GCKeyInsert: Swift.String
export var GCKeyInternational1: Swift.String
export var GCKeyInternational2: Swift.String
export var GCKeyInternational3: Swift.String
export var GCKeyInternational4: Swift.String
export var GCKeyInternational5: Swift.String
export var GCKeyInternational6: Swift.String
export var GCKeyInternational7: Swift.String
export var GCKeyInternational8: Swift.String
export var GCKeyInternational9: Swift.String
export var GCKeyJ: Swift.String
export var GCKeyK: Swift.String
export var GCKeyKeypad0: Swift.String
export var GCKeyKeypad1: Swift.String
export var GCKeyKeypad2: Swift.String
export var GCKeyKeypad3: Swift.String
export var GCKeyKeypad4: Swift.String
export var GCKeyKeypad5: Swift.String
export var GCKeyKeypad6: Swift.String
export var GCKeyKeypad7: Swift.String
export var GCKeyKeypad8: Swift.String
export var GCKeyKeypad9: Swift.String
export var GCKeyKeypadAsterisk: Swift.String
export var GCKeyKeypadEnter: Swift.String
export var GCKeyKeypadEqualSign: Swift.String
export var GCKeyKeypadHyphen: Swift.String
export var GCKeyKeypadNumLock: Swift.String
export var GCKeyKeypadPeriod: Swift.String
export var GCKeyKeypadPlus: Swift.String
export var GCKeyKeypadSlash: Swift.String
export var GCKeyL: Swift.String
export var GCKeyLANG1: Swift.String
export var GCKeyLANG2: Swift.String
export var GCKeyLANG3: Swift.String
export var GCKeyLANG4: Swift.String
export var GCKeyLANG5: Swift.String
export var GCKeyLANG6: Swift.String
export var GCKeyLANG7: Swift.String
export var GCKeyLANG8: Swift.String
export var GCKeyLANG9: Swift.String
export var GCKeyLeftAlt: Swift.String
export var GCKeyLeftArrow: Swift.String
export var GCKeyLeftControl: Swift.String
export var GCKeyLeftGUI: Swift.String
export var GCKeyLeftShift: Swift.String
export var GCKeyM: Swift.String
export var GCKeyN: Swift.String
export var GCKeyNine: Swift.String
export var GCKeyNonUSBackslash: Swift.String
export var GCKeyNonUSPound: Swift.String
export var GCKeyO: Swift.String
export var GCKeyOne: Swift.String
export var GCKeyOpenBracket: Swift.String
export var GCKeyP: Swift.String
export var GCKeyPageDown: Swift.String
export var GCKeyPageUp: Swift.String
export var GCKeyPause: Swift.String
export var GCKeyPeriod: Swift.String
export var GCKeyPower: Swift.String
export var GCKeyPrintScreen: Swift.String
export var GCKeyQ: Swift.String
export var GCKeyQuote: Swift.String
export var GCKeyR: Swift.String
export var GCKeyReturnOrEnter: Swift.String
export var GCKeyRightAlt: Swift.String
export var GCKeyRightArrow: Swift.String
export var GCKeyRightControl: Swift.String
export var GCKeyRightGUI: Swift.String
export var GCKeyRightShift: Swift.String
export var GCKeyS: Swift.String
export var GCKeyScrollLock: Swift.String
export var GCKeySemicolon: Swift.String
export var GCKeySeven: Swift.String
export var GCKeySix: Swift.String
export var GCKeySlash: Swift.String
export var GCKeySpacebar: Swift.String
export var GCKeyT: Swift.String
export var GCKeyTab: Swift.String
export var GCKeyThree: Swift.String
export var GCKeyTwo: Swift.String
export var GCKeyU: Swift.String
export var GCKeyUpArrow: Swift.String
export var GCKeyV: Swift.String
export var GCKeyW: Swift.String
export var GCKeyX: Swift.String
export var GCKeyY: Swift.String
export var GCKeyZ: Swift.String
export var GCKeyZero: Swift.String
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GCMicroGamepadSnapShotDataV100FromNSData(param1: Swift.UnsafeMutablePointer<GameController.GCMicroGamepadSnapShotDataV100>, param2: Foundation.Data): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function GCMicroGamepadSnapshotDataFromNSData(param1: Swift.UnsafeMutablePointer<GameController.GCMicroGamepadSnapshotData>, param2: Foundation.Data): Swift.Bool;
export var GCProductCategoryCoalescedRemote: Swift.String
export var GCProductCategoryControlCenterRemote: Swift.String
export var GCProductCategoryDualSense: Swift.String
export var GCProductCategoryDualShock4: Swift.String
export var GCProductCategoryHID: Swift.String
export var GCProductCategoryKeyboard: Swift.String
export var GCProductCategoryMFi: Swift.String
export var GCProductCategoryMouse: Swift.String
export var GCProductCategorySiriRemote1stGen: Swift.String
export var GCProductCategorySiriRemote2ndGen: Swift.String
export var GCProductCategoryUniversalElectronicsRemote: Swift.String
export var GCProductCategoryXboxOne: Swift.String
/**
 * @paramLabel _
 */
export function NSDataFromGCExtendedGamepadSnapShotDataV100(param1: Swift.UnsafeMutablePointer<GameController.GCExtendedGamepadSnapShotDataV100>): Foundation.Data;
/**
 * @paramLabel _
 */
export function NSDataFromGCExtendedGamepadSnapshotData(param1: Swift.UnsafeMutablePointer<GameController.GCExtendedGamepadSnapshotData>): Foundation.Data;
/**
 * @paramLabel _
 */
export function NSDataFromGCGamepadSnapShotDataV100(param1: Swift.UnsafeMutablePointer<GameController.GCGamepadSnapShotDataV100>): Foundation.Data;
/**
 * @paramLabel _
 */
export function NSDataFromGCMicroGamepadSnapShotDataV100(param1: Swift.UnsafeMutablePointer<GameController.GCMicroGamepadSnapShotDataV100>): Foundation.Data;
/**
 * @paramLabel _
 */
export function NSDataFromGCMicroGamepadSnapshotData(param1: Swift.UnsafeMutablePointer<GameController.GCMicroGamepadSnapshotData>): Foundation.Data;
export var GCInputButtonA: Swift.String
export var GCInputButtonB: Swift.String
export var GCInputButtonX: Swift.String
export var GCInputButtonY: Swift.String
export var GCInputDirectionPad: Swift.String
export var GCInputLeftThumbstick: Swift.String
export var GCInputRightThumbstick: Swift.String
export var GCInputLeftShoulder: Swift.String
export var GCInputRightShoulder: Swift.String
export var GCInputLeftTrigger: Swift.String
export var GCInputRightTrigger: Swift.String
export var GCInputLeftThumbstickButton: Swift.String
export var GCInputRightThumbstickButton: Swift.String
export var GCInputButtonHome: Swift.String
export var GCInputButtonMenu: Swift.String
export var GCInputButtonOptions: Swift.String
export var GCInputButtonShare: Swift.String
export var GCInputXboxPaddleOne: Swift.String
export var GCInputXboxPaddleTwo: Swift.String
export var GCInputXboxPaddleThree: Swift.String
export var GCInputXboxPaddleFour: Swift.String
export var GCInputDualShockTouchpadOne: Swift.String
export var GCInputDualShockTouchpadTwo: Swift.String
export var GCInputDualShockTouchpadButton: Swift.String
export var kIOHIDGCSyntheticDeviceKey: Swift.String