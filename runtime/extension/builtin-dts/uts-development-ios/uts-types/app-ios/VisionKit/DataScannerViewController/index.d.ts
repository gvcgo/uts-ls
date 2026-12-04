export * from "./ScanningUnavailable"
export * from "./TextContentType"
export * from "./QualityLevel"
export * from "./RecognizedDataType"

import * as ObjectiveC from 'ObjectiveC';
import * as _Concurrency from '_Concurrency';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as VisionKit from 'VisionKit';
import * as Swift from 'Swift';

/**
 * An object that scans the camera live video for text, data in text, and machine-readable codes.
 */
export class DataScannerViewController extends UIKit.UIViewController{
    /**
     * A Boolean value that indicates whether the device supports data scanning.
     */
    static isSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether the user grants your app access to the camera and doesn’t have any restrictions to using the camera.
     */
    static isAvailable: Swift.Bool
    /**
     * The identifiers for the languages that the data scanner recognizes.
     */
    static supportedTextRecognitionLanguages: Swift.String[]
    /**
     * The delegate that handles user interaction with items recognized by the data scanner.
     */
    delegate: VisionKit.DataScannerViewControllerDelegate
    /**
     * A view that the data scanner displays over its view without interfering with the Live Text interface.
     */
    overlayContainerView: UIKit.UIView
    /**
     * The types of data that the data scanner identifies in the live video.
     */
    recognizedDataTypes: Swift.Set<VisionKit.DataScannerViewController.RecognizedDataType>
    /**
     * The resolution that the scanner uses to find data.
     */
    qualityLevel: VisionKit.DataScannerViewController.QualityLevel
    /**
     * A Boolean value that indicates whether the scanner should identify all items in the live video.
     */
    recognizesMultipleItems: Swift.Bool
    /**
     * A Boolean value that determines the frequency at which the scanner updates the geometry of recognized items.
     */
    isHighFrameRateTrackingEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether users can use a two-finger pinch-to-zoom gesture.
     */
    isPinchToZoomEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the scanner provides help to the user when selecting items.
     */
    isGuidanceEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the scanner displays highlights around recognized items.
     */
    isHighlightingEnabled: Swift.Bool
    /**
     * The area of the live video in view coordinates that the data scanner searches for items.
     */
    regionOfInterest: CoreFoundation.CGRect
    /**
     * A Boolean value that indicates whether the data scanner is actively looking for items.
     */
    isScanning: Swift.Bool
    /**
     * An asynchronous array of items that the data scanner currently recognizes in the camera’s live video.
     */
    recognizedItems: _Concurrency.AsyncStream
    /**
     * The minimum zoom factor that the camera supports.
     */
    minZoomFactor: Swift.Double
    /**
     * The maximum zoom factor that the camera supports.
     */
    maxZoomFactor: Swift.Double
    /**
     * The zoom factor for the live video in the camera.
     */
    zoomFactor: Swift.Double
    /**
     * Creates a scanner for finding data, such as text and machine-readable codes, in the camera’s live video.
     * @paramLabel recognizedDataTypes
     * @paramLabel qualityLevel
     * @paramLabel recognizesMultipleItems
     * @paramLabel isHighFrameRateTrackingEnabled
     * @paramLabel isPinchToZoomEnabled
     * @paramLabel isGuidanceEnabled
     * @paramLabel isHighlightingEnabled
     */
    constructor(recognizedDataTypes: Swift.Set<VisionKit.DataScannerViewController.RecognizedDataType>, qualityLevel: VisionKit.DataScannerViewController.QualityLevel, recognizesMultipleItems: Swift.Bool, isHighFrameRateTrackingEnabled: Swift.Bool, isPinchToZoomEnabled: Swift.Bool, isGuidanceEnabled: Swift.Bool, isHighlightingEnabled: Swift.Bool);
    /**
     * Creates the view that the controller manages.
     */
    loadView(): void;
    /**
     * Performs some action after the system loads the view into memory.
     */
    viewDidLoad(): void;
    /**
     * Performs some action before the view appears.
     * @paramLabel _
     */
    viewWillAppear(param1: Swift.Bool): void;
    /**
     * Performs some action after the view disappears.
     * @paramLabel _
     */
    viewDidDisappear(param1: Swift.Bool): void;
    /**
     * Captures a high-resolution photo of the camera’s live video.
     */
    capturePhoto(): UIKit.UIImage;
    /**
     * Starts scanning the camera’s live video for data.
     */
    startScanning(): void;
    /**
     * Stops scanning the camera’s live video for data.
     */
    stopScanning(): void;
}