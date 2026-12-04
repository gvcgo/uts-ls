import * as MapKit from 'MapKit';

/**
 * Methods you implement to respond to changes in the LookAround view controller.
 */
export interface MKLookAroundViewControllerDelegate<MKLookAroundViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the scene is about to update.
     * @paramLabel _
     */
    lookAroundViewControllerWillUpdateScene<MKLookAroundViewControllerDelegate>(param1: MapKit.MKLookAroundViewController): void;
    /**
     * Tells the delegate that the scene updated.
     * @paramLabel _
     */
    lookAroundViewControllerDidUpdateScene<MKLookAroundViewControllerDelegate>(param1: MapKit.MKLookAroundViewController): void;
    /**
     * Tells the delegate when the view controller is about to enter full-screen mode.
     * @paramLabel _
     */
    lookAroundViewControllerWillPresentFullScreen<MKLookAroundViewControllerDelegate>(param1: MapKit.MKLookAroundViewController): void;
    /**
     * Tells the delegate when the view controller enters full-screen mode.
     * @paramLabel _
     */
    lookAroundViewControllerDidPresentFullScreen<MKLookAroundViewControllerDelegate>(param1: MapKit.MKLookAroundViewController): void;
    /**
     * Tells the delegate when the view controller is about to exit full-screen mode.
     * @paramLabel _
     */
    lookAroundViewControllerWillDismissFullScreen<MKLookAroundViewControllerDelegate>(param1: MapKit.MKLookAroundViewController): void;
    /**
     * Tells the delegate when the view controller exits full-screen mode.
     * @paramLabel _
     */
    lookAroundViewControllerDidDismissFullScreen<MKLookAroundViewControllerDelegate>(param1: MapKit.MKLookAroundViewController): void;
}