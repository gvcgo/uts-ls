import * as VisionKit from 'VisionKit';

/**
 * A delegate protocol through which the document camera returns its scanned results.
 */
export interface VNDocumentCameraViewControllerDelegate<VNDocumentCameraViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that document scanning failed while the camera view controller was active.
     * @paramLabel _
     * @paramLabel didFinishWith
     */
    documentCameraViewController<VNDocumentCameraViewControllerDelegate>(param1: VisionKit.VNDocumentCameraViewController, didFinishWith: VisionKit.VNDocumentCameraScan): void;
    /**
     * Tells the delegate that the user canceled out of the document scanner camera.
     * @paramLabel _
     */
    documentCameraViewControllerDidCancel<VNDocumentCameraViewControllerDelegate>(param1: VisionKit.VNDocumentCameraViewController): void;
    /**
     * Tells the delegate that document scanning failed while the camera view controller was active.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    documentCameraViewController<VNDocumentCameraViewControllerDelegate>(param1: VisionKit.VNDocumentCameraViewController, didFailWithError: Error): void;
}