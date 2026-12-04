export * from "./Status"
export * from "./HDRMode"
export * from "./ActionAtItemEnd"
export * from "./WaitingReason"
export * from "./TimeControlStatus"
export * from "./RateDidChangeReason"

import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that provides the interface to control the player’s transport behavior.
 */
export class AVPlayer extends ObjectiveC.NSObject{
    /**
     * Creates a new player to play the specified player item.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Creates a new player to play the specified player item.
     * @paramLabel playerItem
     */
    constructor(playerItem: AVFoundation.AVPlayerItem);
    /**
     * A value that indicates the readiness of a player object for playback.
     */
    status: AVFoundation.AVPlayer.Status
    /**
     * An error that caused a failure.
     */
    error: Error
    /**
     * Creates a new player to play the specified player item.
     */
    constructor();
    /**
     * A notification that a player posts when its rate changes.
     */
    static rateDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A key to retrieve the reason for the rate change.
     */
    static rateDidChangeReasonKey: Swift.String
    /**
     * A key to retrieve the identifier of the participant that originates the rate change.
     */
    static rateDidChangeOriginatingParticipantKey: Swift.String
    /**
     * A notification that’s posted whenever HDR playback eligibility changes.
     */
    static eligibleForHDRPlaybackDidChangeNotification: Foundation.NSNotification.Name
    /**
     * The current playback rate.
     */
    rate: Swift.Float
    /**
     * A default rate at which to begin playback.
     */
    defaultRate: Swift.Float
    /**
     * Begins playback of the current item.
     */
    play(): void;
    /**
     * Pauses playback of the current item.
     */
    pause(): void;
    /**
     * A value that indicates whether playback is in progress, paused indefinitely, or waiting for network conditions to improve.
     */
    timeControlStatus: AVFoundation.AVPlayer.TimeControlStatus
    /**
     * The reason the player is currently waiting for playback to begin or resume.
     */
    reasonForWaitingToPlay: AVFoundation.AVPlayer.WaitingReason
    /**
     * Plays the available media data immediately, at the specified rate.
     * @paramLabel atRate
     */
    playImmediately(atRate: Swift.Float): void;
    /**
     * The item for which the player is currently controlling playback.
     */
    currentItem: AVFoundation.AVPlayerItem
    /**
     * Replaces the current item with a new item.
     * @paramLabel with
     */
    replaceCurrentItem(_with: AVFoundation.AVPlayerItem): void;
    /**
     * The action to perform when the current player item has finished playing.
     */
    actionAtItemEnd: AVFoundation.AVPlayer.ActionAtItemEnd
    /**
     * Returns the current time of the current player item.
     */
    currentTime(): CoreMedia.CMTime;
    /**
     * Requests that the player seek to a specified date, and to notify you when the seek is complete.
     * @paramLabel to
     */
    seek(to: Foundation.Date): void;
    /**
     * Requests that the player seek to a specified date, and to notify you when the seek is complete.
     * @paramLabel to
     * @paramLabel completionHandler
     */
    seek(to: Foundation.Date, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Requests that the player seek to a specified date, and to notify you when the seek is complete.
     * @paramLabel to
     */
    seek(to: Foundation.Date): Swift.Bool;
    /**
     * Requests that the player seek to a specified date, and to notify you when the seek is complete.
     * @paramLabel to
     */
    seek(to: CoreMedia.CMTime): void;
    /**
     * Requests that the player seek to a specified date, and to notify you when the seek is complete.
     * @paramLabel to
     * @paramLabel toleranceBefore
     * @paramLabel toleranceAfter
     */
    seek(to: CoreMedia.CMTime, toleranceBefore: CoreMedia.CMTime, toleranceAfter: CoreMedia.CMTime): void;
    /**
     * Requests that the player seek to a specified date, and to notify you when the seek is complete.
     * @paramLabel to
     * @paramLabel completionHandler
     */
    seek(to: CoreMedia.CMTime, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Requests that the player seek to a specified date, and to notify you when the seek is complete.
     * @paramLabel to
     */
    seek(to: CoreMedia.CMTime): Swift.Bool;
    /**
     * Requests that the player seek to a specified date, and to notify you when the seek is complete.
     * @paramLabel to
     * @paramLabel toleranceBefore
     * @paramLabel toleranceAfter
     * @paramLabel completionHandler
     */
    seek(to: CoreMedia.CMTime, toleranceBefore: CoreMedia.CMTime, toleranceAfter: CoreMedia.CMTime, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Requests that the player seek to a specified date, and to notify you when the seek is complete.
     * @paramLabel to
     * @paramLabel toleranceBefore
     * @paramLabel toleranceAfter
     */
    seek(to: CoreMedia.CMTime, toleranceBefore: CoreMedia.CMTime, toleranceAfter: CoreMedia.CMTime): Swift.Bool;
    /**
     * A Boolean value that indicates whether the player should automatically delay playback in order to minimize stalling.
     */
    automaticallyWaitsToMinimizeStalling: Swift.Bool
    /**
     * Synchronizes the playback rate and time of the current item with an external source.
     * @paramLabel _
     * @paramLabel time
     * @paramLabel atHostTime
     */
    setRate(param1: Swift.Float, time: CoreMedia.CMTime, atHostTime: CoreMedia.CMTime): void;
    /**
     * Begins loading media data to prime the media pipelines for playback.
     * @paramLabel atRate
     * @paramLabel completionHandler
     */
    preroll(atRate: Swift.Float, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Begins loading media data to prime the media pipelines for playback.
     * @paramLabel atRate
     */
    preroll(atRate: Swift.Float): Swift.Bool;
    /**
     * Cancels any pending preroll requests and invokes the corresponding completion handlers, if present.
     */
    cancelPendingPrerolls(): void;
    /**
     * A clock the player uses for item time bases.
     */
    sourceClock: CoreMedia.CMClock
    /**
     * Requests the periodic invocation of a given block during playback to report changing time.
     * @paramLabel forInterval
     * @paramLabel queue
     * @paramLabel using
     */
    addPeriodicTimeObserver(forInterval: CoreMedia.CMTime, queue: Dispatch.DispatchQueue, using: (param0: (CoreMedia.CMTime))=> void): any;
    /**
     * Requests the invocation of a block when specified times are traversed during normal playback.
     * @paramLabel forTimes
     * @paramLabel queue
     * @paramLabel using
     */
    addBoundaryTimeObserver(forTimes: Foundation.NSValue[], queue: Dispatch.DispatchQueue, using: (param0: void)=> void): any;
    /**
     * Cancels a previously registered periodic or boundary time observer.
     * @paramLabel _
     */
    removeTimeObserver(param1: any): void;
    /**
     * The audio playback volume for the player.
     */
    volume: Swift.Float
    /**
     * A Boolean value that indicates whether the audio output of the player is muted.
     */
    isMuted: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver should apply the current selection criteria automatically to player items.
     */
    appliesMediaSelectionCriteriaAutomatically: Swift.Bool
    /**
     * Applies automatic selection criteria for media that has the specified media characteristic.
     * @paramLabel _
     * @paramLabel forMediaCharacteristic
     */
    setMediaSelectionCriteria(param1: AVFoundation.AVPlayerMediaSelectionCriteria, forMediaCharacteristic: AVFoundation.AVMediaCharacteristic): void;
    /**
     * Returns the automatic selection criteria for media items with the specified media characteristic.
     * @paramLabel forMediaCharacteristic
     */
    mediaSelectionCriteria(forMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVPlayerMediaSelectionCriteria;
    /**
     * A Boolean value that indicates whether the player allows switching to external playback mode.
     */
    allowsExternalPlayback: Swift.Bool
    /**
     * A Boolean value that indicates whether the player is currently playing video in external playback mode.
     */
    isExternalPlaybackActive: Swift.Bool
    /**
     * A Boolean value that indicates whether the player should automatically switch to external playback mode while the external screen mode is active.
     */
    usesExternalPlaybackWhileExternalScreenIsActive: Swift.Bool
    /**
     * The video gravity of the player for external playback mode only.
     */
    externalPlaybackVideoGravity: AVFoundation.AVLayerVideoGravity
    /**
     * A Boolean value that indicates whether output is being obscured because of insufficient external protection.
     */
    isOutputObscuredDueToInsufficientExternalProtection: Swift.Bool
    /**
     * The HDR modes that are available for playback.
     */
    static availableHDRModes: AVFoundation.AVPlayer.HDRMode
    /**
     * A Boolean value that indicates whether the current device can present content to an HDR display.
     */
    static eligibleForHDRPlayback: Swift.Bool
    /**
     * A Boolean value that indicates whether video playback prevents display and device sleep.
     */
    preventsDisplaySleepDuringVideoPlayback: Swift.Bool
    /**
     * A policy that determines how playback of audiovisual media continues when the app transitions to the background.
     */
    audiovisualBackgroundPlaybackPolicy: AVFoundation.AVPlayerAudiovisualBackgroundPlaybackPolicy
    /**
     * The playback coordinator for the player.
     */
    playbackCoordinator: AVFoundation.AVPlayerPlaybackCoordinator
    /**
     * A Boolean value that indicates whether the player uses closed captioning.
     */
    isClosedCaptionDisplayEnabled: Swift.Bool
    /**
     * The host clock for item time bases.
     */
    masterClock: CoreMedia.CMClock
}