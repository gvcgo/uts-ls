import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

/**
 * Methods you can implement to respond to changes in the state of an AR session.
 */
export interface ARSessionObserver<ARSessionObserver> extends NSObjectProtocol{
    /**
     * Provides information for nearby users about your perspective in the environment.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    session<ARSessionObserver>(param1: ARKit.ARSession, didFailWithError: Error): void;
    /**
     * Provides information for nearby users about your perspective in the environment.
     * @paramLabel _
     * @paramLabel cameraDidChangeTrackingState
     */
    session<ARSessionObserver>(param1: ARKit.ARSession, cameraDidChangeTrackingState: ARKit.ARCamera): void;
    /**
     * Tells the delegate that the session has temporarily stopped processing frames and tracking device position. 
     * @paramLabel _
     */
    sessionWasInterrupted<ARSessionObserver>(param1: ARKit.ARSession): void;
    /**
     * Tells the delegate that the session has resumed processing frames and tracking device position.
     * @paramLabel _
     */
    sessionInterruptionEnded<ARSessionObserver>(param1: ARKit.ARSession): void;
    /**
     * Asks the delegate whether to attempt recovery of world-tracking state after an interruption.
     * @paramLabel _
     */
    sessionShouldAttemptRelocalization<ARSessionObserver>(param1: ARKit.ARSession): Swift.Bool;
    /**
     * Provides information for nearby users about your perspective in the environment.
     * @paramLabel _
     * @paramLabel didOutputAudioSampleBuffer
     */
    session<ARSessionObserver>(param1: ARKit.ARSession, didOutputAudioSampleBuffer: CoreMedia.CMSampleBuffer): void;
    /**
     * Provides information for nearby users about your perspective in the environment.
     * @paramLabel _
     * @paramLabel didOutputCollaborationData
     */
    session<ARSessionObserver>(param1: ARKit.ARSession, didOutputCollaborationData: ARKit.ARSession.CollaborationData): void;
    /**
     * Provides information for nearby users about your perspective in the environment.
     * @paramLabel _
     * @paramLabel didChange
     */
    session<ARSessionObserver>(param1: ARKit.ARSession, didChange: ARKit.ARGeoTrackingStatus): void;
}