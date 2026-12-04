import * as VisionKit from 'VisionKit';

/**
 * A delegate object that handles user interaction with items that the data scanner recognizes.
 */
export interface DataScannerViewControllerDelegate<DataScannerViewControllerDelegate>{
    /**
     * Handles when the user or your code changes the zoom factor.
     * @paramLabel _
     */
    dataScannerDidZoom<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController): void;
    /**
     * Handles when the data scanner becomes unavailable and stops scanning. 
     * @paramLabel _
     * @paramLabel didTapOn
     */
    dataScanner<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController, didTapOn: VisionKit.RecognizedItem): void;
    /**
     * Handles when the data scanner becomes unavailable and stops scanning. 
     * @paramLabel _
     * @paramLabel didAdd
     * @paramLabel allItems
     */
    dataScanner<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController, didAdd: VisionKit.RecognizedItem[], allItems: VisionKit.RecognizedItem[]): void;
    /**
     * Handles when the data scanner becomes unavailable and stops scanning. 
     * @paramLabel _
     * @paramLabel didUpdate
     * @paramLabel allItems
     */
    dataScanner<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController, didUpdate: VisionKit.RecognizedItem[], allItems: VisionKit.RecognizedItem[]): void;
    /**
     * Handles when the data scanner becomes unavailable and stops scanning. 
     * @paramLabel _
     * @paramLabel didRemove
     * @paramLabel allItems
     */
    dataScanner<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController, didRemove: VisionKit.RecognizedItem[], allItems: VisionKit.RecognizedItem[]): void;
    /**
     * Handles when the data scanner becomes unavailable and stops scanning. 
     * @paramLabel _
     * @paramLabel becameUnavailableWithError
     */
    dataScanner<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController, becameUnavailableWithError: VisionKit.DataScannerViewController.ScanningUnavailable): void;
    /**
     * Handles when the user or your code changes the zoom factor.
     * @paramLabel _
     */
    dataScannerDidZoom<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController): void;
    /**
     * Handles when the data scanner becomes unavailable and stops scanning. 
     * @paramLabel _
     * @paramLabel didTapOn
     */
    dataScanner<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController, didTapOn: VisionKit.RecognizedItem): void;
    /**
     * Handles when the data scanner becomes unavailable and stops scanning. 
     * @paramLabel _
     * @paramLabel didAdd
     * @paramLabel allItems
     */
    dataScanner<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController, didAdd: VisionKit.RecognizedItem[], allItems: VisionKit.RecognizedItem[]): void;
    /**
     * Handles when the data scanner becomes unavailable and stops scanning. 
     * @paramLabel _
     * @paramLabel didUpdate
     * @paramLabel allItems
     */
    dataScanner<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController, didUpdate: VisionKit.RecognizedItem[], allItems: VisionKit.RecognizedItem[]): void;
    /**
     * Handles when the data scanner becomes unavailable and stops scanning. 
     * @paramLabel _
     * @paramLabel didRemove
     * @paramLabel allItems
     */
    dataScanner<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController, didRemove: VisionKit.RecognizedItem[], allItems: VisionKit.RecognizedItem[]): void;
    /**
     * Handles when the data scanner becomes unavailable and stops scanning. 
     * @paramLabel _
     * @paramLabel becameUnavailableWithError
     */
    dataScanner<DataScannerViewControllerDelegate>(param1: VisionKit.DataScannerViewController, becameUnavailableWithError: VisionKit.DataScannerViewController.ScanningUnavailable): void;
}