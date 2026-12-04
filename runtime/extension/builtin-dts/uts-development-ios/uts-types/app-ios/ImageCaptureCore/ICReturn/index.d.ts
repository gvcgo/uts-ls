export * from "./Code"

import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';
import * as Foundation from 'Foundation';

/**
 * An error returned from ImageCaptureCore.
 */
export class ICReturn{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for the error.
     */
    static errorDomain: Swift.String
    /**
     * Operation successful.
     */
    static success: ImageCaptureCore.ICReturn.Code
    /**
     * An invalid parameter was found.
     */
    static invalidParam: ImageCaptureCore.ICReturn.Code
    /**
     * Communication between different components of Image Capture timed out.
     */
    static communicationTimedOut: ImageCaptureCore.ICReturn.Code
    /**
     * The scan operation is canceled.
     */
    static scanOperationCanceled: ImageCaptureCore.ICReturn.Code
    /**
     * Scanner is being used by a local user. 
     */
    static scannerInUseByLocalUser: ImageCaptureCore.ICReturn.Code
    /**
     * Scanner is being used by a remote user.
     */
    static scannerInUseByRemoteUser: ImageCaptureCore.ICReturn.Code
    /**
     * Failed to open a session on a specified device.
     */
    static deviceFailedToOpenSession: ImageCaptureCore.ICReturn.Code
    /**
     * Failed to close a session on a specified device.
     */
    static deviceFailedToCloseSession: ImageCaptureCore.ICReturn.Code
    /**
     * Failed to select a functional unit on the specified scanner.
     */
    static scannerFailedToSelectFunctionalUnit: ImageCaptureCore.ICReturn.Code
    /**
     * Overview scan operation failed to complete on the specified scanner.
     */
    static scannerFailedToCompleteOverviewScan: ImageCaptureCore.ICReturn.Code
    /**
     * Scan operation failed to complete on the specified scanner.
     */
    static scannerFailedToCompleteScan: ImageCaptureCore.ICReturn.Code
    /**
     * An unsolicited status information was received from a scanner.
     */
    static receivedUnsolicitedScannerStatusInfo: ImageCaptureCore.ICReturn.Code
    /**
     * An unsolicited error information was received from a scanner.
     */
    static receivedUnsolicitedScannerErrorInfo: ImageCaptureCore.ICReturn.Code
    /**
     * A non-specific error occurred while downloading a file.
     */
    static downloadFailed: ImageCaptureCore.ICReturn.Code
    /**
     * A non-specific error occurred while updownloading a file.
     */
    static uploadFailed: ImageCaptureCore.ICReturn.Code
    /**
     * Failed to complete a pass-through (e.g., PTP pass-through) command.
     */
    static failedToCompletePassThroughCommand: ImageCaptureCore.ICReturn.Code
    /**
     * A download operation was canceled.
     */
    static downloadCanceled: ImageCaptureCore.ICReturn.Code
    /**
     * Failed to enable tethered-capture on a camera device.
     */
    static failedToEnabeTethering: ImageCaptureCore.ICReturn.Code
    /**
     * A request to send a message to a device failed.
     */
    static failedToDisabeTethering: ImageCaptureCore.ICReturn.Code
    /**
     * A request to send a message to a device failed.
     */
    static failedToCompleteSendMessageRequest: ImageCaptureCore.ICReturn.Code
    /**
     * A request to delete files failed.
     */
    static deleteFilesFailed: ImageCaptureCore.ICReturn.Code
    /**
     * A request to delete files was canceled.
     */
    static deleteFilesCanceled: ImageCaptureCore.ICReturn.Code
    /**
     * The device is locked with a passcode. Its contents cannot be seen unless it is unlocked.
     */
    static deviceIsPasscodeLocked: ImageCaptureCore.ICReturn.Code
    /**
     * Failed to take a tethered-capture picture on a camera device.
     */
    static deviceFailedToTakePicture: ImageCaptureCore.ICReturn.Code
    /**
     * Failed to open session because software to communicate with the device is not installed.
     */
    static deviceSoftwareNotInstalled: ImageCaptureCore.ICReturn.Code
    /**
     * Failed to open session because software to communicate with the device is being installed.
     */
    static deviceSoftwareIsBeingInstalled: ImageCaptureCore.ICReturn.Code
    /**
     * Software installation for the device has completed successfully.
     */
    static deviceSoftwareInstallationCompleted: ImageCaptureCore.ICReturn.Code
    /**
     * Software installation for the device has been canceled.
     */
    static deviceSoftwareInstallationCanceled: ImageCaptureCore.ICReturn.Code
    /**
     * Software installation for the device failed.
     */
    static deviceSoftwareInstallationFailed: ImageCaptureCore.ICReturn.Code
    /**
     * Software for the device is not available from Apple.
     */
    static deviceSoftwareNotAvailable: ImageCaptureCore.ICReturn.Code
    /**
     * A pairing request for an Apple Device failed.
     */
    static deviceCouldNotPair: ImageCaptureCore.ICReturn.Code
    /**
     * An unpairing request for an Apple Device failed.
     */
    static deviceCouldNotUnpair: ImageCaptureCore.ICReturn.Code
    /**
     * The device reports credentials are required to open the device.
     */
    static deviceNeedsCredentials: ImageCaptureCore.ICReturn.Code
    /**
     * The device is currently enumerating assets.
     */
    static deviceIsBusyEnumerating: ImageCaptureCore.ICReturn.Code
    /**
     * The device has experienced a general failure.
     */
    static deviceCommandGeneralFailure: ImageCaptureCore.ICReturn.Code
    /**
     * Failed to complete a data transaction.
     */
    static deviceFailedToCompleteTransfer: ImageCaptureCore.ICReturn.Code
    /**
     * Failed to send data.
     */
    static deviceFailedToSendData: ImageCaptureCore.ICReturn.Code
    /**
     * Session is not open.
     */
    static sessionNotOpened: ImageCaptureCore.ICReturn.Code
    /**
     * EXFAT volume is invalid, and cannot be enumerated.
     */
    static exFATVolumeInvalid: ImageCaptureCore.ICReturn.Code
    /**
     * Multierror
     */
    static multiErrorDictionary: ImageCaptureCore.ICReturn.Code
}