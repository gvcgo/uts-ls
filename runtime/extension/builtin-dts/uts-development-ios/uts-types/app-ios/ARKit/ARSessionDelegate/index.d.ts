import * as ARKit from 'ARKit';

/**
 * Methods you can implement to receive captured video frame images and tracking state from an AR session. 
 */
export interface ARSessionDelegate<ARSessionDelegate> extends ARSessionObserver, NSObjectProtocol{
    /**
     * Tells the delegate that one or more anchors have been removed from the session.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    session<ARSessionDelegate>(param1: ARKit.ARSession, didUpdate: ARKit.ARFrame): void;
    /**
     * Tells the delegate that one or more anchors have been removed from the session.
     * @paramLabel _
     * @paramLabel didAdd
     */
    session<ARSessionDelegate>(param1: ARKit.ARSession, didAdd: ARKit.ARAnchor[]): void;
    /**
     * Tells the delegate that one or more anchors have been removed from the session.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    session<ARSessionDelegate>(param1: ARKit.ARSession, didUpdate: ARKit.ARAnchor[]): void;
    /**
     * Tells the delegate that one or more anchors have been removed from the session.
     * @paramLabel _
     * @paramLabel didRemove
     */
    session<ARSessionDelegate>(param1: ARKit.ARSession, didRemove: ARKit.ARAnchor[]): void;
}