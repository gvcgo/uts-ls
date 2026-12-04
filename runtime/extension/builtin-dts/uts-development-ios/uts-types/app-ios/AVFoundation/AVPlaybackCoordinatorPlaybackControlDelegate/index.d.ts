import * as AVFoundation from 'AVFoundation';

/**
 * A protocol that defines the method to implement to respond to playback commands from the playback coordinator.
 */
export interface AVPlaybackCoordinatorPlaybackControlDelegate<AVPlaybackCoordinatorPlaybackControlDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate to expect playback soon and to start buffering media data in preparation.
     * @paramLabel _
     * @paramLabel didIssue
     * @paramLabel completionHandler
     */
    playbackCoordinator<AVPlaybackCoordinatorPlaybackControlDelegate>(param1: AVFoundation.AVDelegatingPlaybackCoordinator, didIssue: AVFoundation.AVDelegatingPlaybackCoordinatorPlayCommand, completionHandler: (param0: void)=> void): void;
    /**
     * Tells the delegate to expect playback soon and to start buffering media data in preparation.
     * @paramLabel _
     * @paramLabel didIssue
     */
    playbackCoordinator<AVPlaybackCoordinatorPlaybackControlDelegate>(param1: AVFoundation.AVDelegatingPlaybackCoordinator, didIssue: AVFoundation.AVDelegatingPlaybackCoordinatorPlayCommand): void;
    /**
     * Tells the delegate to expect playback soon and to start buffering media data in preparation.
     * @paramLabel _
     * @paramLabel didIssue
     * @paramLabel completionHandler
     */
    playbackCoordinator<AVPlaybackCoordinatorPlaybackControlDelegate>(param1: AVFoundation.AVDelegatingPlaybackCoordinator, didIssue: AVFoundation.AVDelegatingPlaybackCoordinatorPauseCommand, completionHandler: (param0: void)=> void): void;
    /**
     * Tells the delegate to expect playback soon and to start buffering media data in preparation.
     * @paramLabel _
     * @paramLabel didIssue
     */
    playbackCoordinator<AVPlaybackCoordinatorPlaybackControlDelegate>(param1: AVFoundation.AVDelegatingPlaybackCoordinator, didIssue: AVFoundation.AVDelegatingPlaybackCoordinatorPauseCommand): void;
    /**
     * Tells the delegate to expect playback soon and to start buffering media data in preparation.
     * @paramLabel _
     * @paramLabel didIssue
     * @paramLabel completionHandler
     */
    playbackCoordinator<AVPlaybackCoordinatorPlaybackControlDelegate>(param1: AVFoundation.AVDelegatingPlaybackCoordinator, didIssue: AVFoundation.AVDelegatingPlaybackCoordinatorSeekCommand, completionHandler: (param0: void)=> void): void;
    /**
     * Tells the delegate to expect playback soon and to start buffering media data in preparation.
     * @paramLabel _
     * @paramLabel didIssue
     */
    playbackCoordinator<AVPlaybackCoordinatorPlaybackControlDelegate>(param1: AVFoundation.AVDelegatingPlaybackCoordinator, didIssue: AVFoundation.AVDelegatingPlaybackCoordinatorSeekCommand): void;
    /**
     * Tells the delegate to expect playback soon and to start buffering media data in preparation.
     * @paramLabel _
     * @paramLabel didIssue
     * @paramLabel completionHandler
     */
    playbackCoordinator<AVPlaybackCoordinatorPlaybackControlDelegate>(param1: AVFoundation.AVDelegatingPlaybackCoordinator, didIssue: AVFoundation.AVDelegatingPlaybackCoordinatorBufferingCommand, completionHandler: (param0: void)=> void): void;
    /**
     * Tells the delegate to expect playback soon and to start buffering media data in preparation.
     * @paramLabel _
     * @paramLabel didIssue
     */
    playbackCoordinator<AVPlaybackCoordinatorPlaybackControlDelegate>(param1: AVFoundation.AVDelegatingPlaybackCoordinator, didIssue: AVFoundation.AVDelegatingPlaybackCoordinatorBufferingCommand): void;
}