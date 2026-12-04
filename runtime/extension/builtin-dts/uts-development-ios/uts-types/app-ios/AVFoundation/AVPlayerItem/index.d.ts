export * from "./Status"

import * as CoreFoundation from 'CoreFoundation';
import * as CoreMedia from 'CoreMedia';
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that models the timing and presentation state of an asset during playback.
 */
export class AVPlayerItem extends ObjectiveC.NSObject{
    /**
     * Creates a player item with the specified asset and the asset keys to automatically load.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Creates a player item with the specified asset and the asset keys to automatically load.
     * @paramLabel asset
     */
    constructor(asset: AVFoundation.AVAsset);
    /**
     * Creates a player item with the specified asset and the asset keys to automatically load.
     * @paramLabel asset
     * @paramLabel automaticallyLoadedAssetKeys
     */
    constructor(asset: AVFoundation.AVAsset, automaticallyLoadedAssetKeys: Swift.String[]);
    /**
     * Creates a copy of the object with the specified zone.
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
    /**
     * Creates a copy of the object with the specified zone.
     */
    copy(): any;
    /**
     * The status of the player item.
     */
    status: AVFoundation.AVPlayerItem.Status
    /**
     * The error that caused the player item to fail.
     */
    error: Error
    /**
     * A notification the system posts when a player item’s time changes discontinuously.
     */
    static timeJumpedNotification: Foundation.NSNotification.Name
    /**
     * A notification the player item posts when its offset from the live time changes.
     */
    static recommendedTimeOffsetFromLiveDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification the player item posts when its media selection changes.
     */
    static mediaSelectionDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A key to retrieve a unique identifier of the participant that caused the time jump.
     */
    static timeJumpedOriginatingParticipantKey: Swift.String
    /**
     * The asset provided during initialization.
     */
    asset: AVFoundation.AVAsset
    /**
     * An array of player item track objects.
     */
    tracks: AVFoundation.AVPlayerItemTrack[]
    /**
     * The duration of the item.
     */
    duration: CoreMedia.CMTime
    /**
     * The size at which the visual portion of the item is presented by the player.
     */
    presentationSize: CoreFoundation.CGSize
    /**
     * An array of the most recently encountered timed metadata.
     */
    timedMetadata: AVFoundation.AVMetadataItem[]
    /**
     * The array of asset keys to be automatically loaded before the player item is ready to play.
     */
    automaticallyLoadedAssetKeys: Swift.String[]
    /**
     * A Boolean value that indicates whether the item can be fast forwarded.
     */
    canPlayFastForward: Swift.Bool
    /**
     * A Boolean value that indicates whether the item can play slower than normal.
     */
    canPlaySlowForward: Swift.Bool
    /**
     * A Boolean value that indicates whether the item can play in reverse.
     */
    canPlayReverse: Swift.Bool
    /**
     * A Boolean value that indicates whether the item can play slowly backward.
     */
    canPlaySlowReverse: Swift.Bool
    /**
     * A Boolean value that indicates whether the item can be quickly reversed.
     */
    canPlayFastReverse: Swift.Bool
    /**
     * A Boolean value that indicates whether the item supports stepping forward.
     */
    canStepForward: Swift.Bool
    /**
     * A Boolean value that indicates whether the item supports stepping backward. 
     */
    canStepBackward: Swift.Bool
    /**
     * A time value that indicates the offset from the live time to start playback, or resume playback after a seek to positive infinity.
     */
    configuredTimeOffsetFromLive: CoreMedia.CMTime
    /**
     * A recommended time offset from the live time based on observed network conditions.
     */
    recommendedTimeOffsetFromLive: CoreMedia.CMTime
    /**
     * A Boolean value that indicates whether the player preserves its time offset from the live time after a buffering operation.
     */
    automaticallyPreservesTimeOffsetFromLive: Swift.Bool
    /**
     * Returns the current time of the item.
     */
    currentTime(): CoreMedia.CMTime;
    /**
     * The time at which forward playback ends.
     */
    forwardPlaybackEndTime: CoreMedia.CMTime
    /**
     * The time at which reverse playback ends.
     */
    reversePlaybackEndTime: CoreMedia.CMTime
    /**
     * An array of time ranges within which it is possible to seek.
     */
    seekableTimeRanges: Foundation.NSValue[]
    /**
     * Sets the current playback time to the time specified by the date object.
     * @paramLabel to
     * @paramLabel completionHandler
     */
    seek(to: CoreMedia.CMTime, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Sets the current playback time to the time specified by the date object.
     * @paramLabel to
     */
    seek(to: CoreMedia.CMTime): Swift.Bool;
    /**
     * Sets the current playback time to the time specified by the date object.
     * @paramLabel to
     * @paramLabel toleranceBefore
     * @paramLabel toleranceAfter
     * @paramLabel completionHandler
     */
    seek(to: CoreMedia.CMTime, toleranceBefore: CoreMedia.CMTime, toleranceAfter: CoreMedia.CMTime, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Sets the current playback time to the time specified by the date object.
     * @paramLabel to
     * @paramLabel toleranceBefore
     * @paramLabel toleranceAfter
     */
    seek(to: CoreMedia.CMTime, toleranceBefore: CoreMedia.CMTime, toleranceAfter: CoreMedia.CMTime): Swift.Bool;
    /**
     * Cancels any pending seek requests and invokes the corresponding completion handlers if present.
     */
    cancelPendingSeeks(): void;
    /**
     * Returns the current time of the item as an 
 object.
     */
    currentDate(): Foundation.Date;
    /**
     * Sets the current playback time to the time specified by the date object.
     * @paramLabel to
     * @paramLabel completionHandler
     */
    seek(to: Foundation.Date, completionHandler: (param0: (Swift.Bool))=> void): Swift.Bool;
    /**
     * Moves the player item’s current time forward or backward by a specified number of steps.
     * @paramLabel byCount
     */
    step(byCount: Swift.Int): void;
    /**
     * The timebase information for the item. 
     */
    timebase: CoreMedia.CMTimebase
    /**
     * The video composition settings to be applied during playback.
     */
    videoComposition: AVFoundation.AVVideoComposition
    /**
     * The custom video compositor.
     */
    customVideoCompositor: AVFoundation.AVVideoCompositing
    /**
     * A Boolean value that indicates whether the item’s timing follows the displayed video frame when seeking with a video composition.
     */
    seekingWaitsForVideoCompositionRendering: Swift.Bool
    /**
     * An array of text style rules that specify the formatting and presentation of Web Video Text Tracks (WebVTT) subtitles.
     */
    textStyleRules: AVFoundation.AVTextStyleRule[]
    /**
     * The video aperture mode to apply during playback.
     */
    videoApertureMode: AVFoundation.AVVideoApertureMode
    /**
     * A Boolean value that indicates whether the player item applies per-frame HDR display metadata during playback.
     */
    appliesPerFrameHDRDisplayMetadata: Swift.Bool
    /**
     * The processing algorithm used to manage audio pitch for scaled audio edits.
     */
    audioTimePitchAlgorithm: AVFoundation.AVAudioTimePitchAlgorithm
    /**
     * A Boolean value that indicates whether the player item allows spatialized audio playback.
     */
    isAudioSpatializationAllowed: Swift.Bool
    /**
     * The source audio channel layouts the player item supports for spatialization.
     */
    allowedAudioSpatializationFormats: AVFoundation.AVAudioSpatializationFormats
    /**
     * The audio mix parameters to be applied during playback.
     */
    audioMix: AVFoundation.AVAudioMix
    /**
     * An array of time ranges indicating media data that is readily available.
     */
    loadedTimeRanges: Foundation.NSValue[]
    /**
     * A Boolean value that indicates whether the item will likely play through without stalling.
     */
    isPlaybackLikelyToKeepUp: Swift.Bool
    /**
     * A Boolean value that indicates whether the internal media buffer is full and that further I/O is suspended.
     */
    isPlaybackBufferFull: Swift.Bool
    /**
     * A Boolean value that indicates whether playback has consumed all buffered media and that playback will stall or end.
     */
    isPlaybackBufferEmpty: Swift.Bool
    /**
     * A Boolean value that indicates whether the player item can use network resources to keep the playback state up to date while paused.
     */
    canUseNetworkResourcesForLiveStreamingWhilePaused: Swift.Bool
    /**
     * The duration the player should buffer media from the network ahead of the playhead to guard against playback disruption.
     */
    preferredForwardBufferDuration: Swift.Double
    /**
     * The desired limit, in bits per second, of network bandwidth consumption for this item.
     */
    preferredPeakBitRate: Swift.Double
    /**
     * A limit of network bandwidth consumption by the item when connecting over expensive networks.
     */
    preferredPeakBitRateForExpensiveNetworks: Swift.Double
    /**
     * The desired maximum resolution of a video that is to be downloaded.
     */
    preferredMaximumResolution: CoreFoundation.CGSize
    /**
     * An upper limit on the resolution of video to download when connecting over expensive networks.
     */
    preferredMaximumResolutionForExpensiveNetworks: CoreFoundation.CGSize
    /**
     * A Boolean value that indicates whether playback starts with the first eligible variant that appears in the stream’s main playlist.
     */
    startsOnFirstEligibleVariant: Swift.Bool
    /**
     * The preferences the player item uses when selecting variant playlists.
     */
    variantPreferences: AVFoundation.AVVariantPreferences
    /**
     * Selects a media option in a given media selection group and deselects all other options in that group.
     * @paramLabel _
     * @paramLabel in
     */
    select(param1: AVFoundation.AVMediaSelectionOption, _in: AVFoundation.AVMediaSelectionGroup): void;
    /**
     * Selects the media option in the specified media selection group that best matches the receiver’s automatic selection criteria.
     * @paramLabel in
     */
    selectMediaOptionAutomatically(_in: AVFoundation.AVMediaSelectionGroup): void;
    /**
     * The current media selections for each of the receiver's media selection groups.
     */
    currentMediaSelection: AVFoundation.AVMediaSelection
    /**
     * Returns an object that represents a snapshot of the network access log.
     */
    accessLog(): AVFoundation.AVPlayerItemAccessLog;
    /**
     * Returns an object that represents a snapshot of the error log.
     */
    errorLog(): AVFoundation.AVPlayerItemErrorLog;
    /**
     * Adds the specified media data collector to the player item’s collection of media collectors.
     * @paramLabel _
     */
    add(param1: AVFoundation.AVPlayerItemOutput): void;
    /**
     * Removes the specified media data collector from the player item’s collection of media collectors.
     * @paramLabel _
     */
    remove(param1: AVFoundation.AVPlayerItemOutput): void;
    /**
     * An array of outputs associated with the player item.
     */
    outputs: AVFoundation.AVPlayerItemOutput[]
    /**
     * Adds the specified media data collector to the player item’s collection of media collectors.
     * @paramLabel _
     */
    add(param1: AVFoundation.AVPlayerItemMediaDataCollector): void;
    /**
     * Removes the specified media data collector from the player item’s collection of media collectors.
     * @paramLabel _
     */
    remove(param1: AVFoundation.AVPlayerItemMediaDataCollector): void;
    /**
     * The collection of associated media data collectors.
     */
    mediaDataCollectors: AVFoundation.AVPlayerItemMediaDataCollector[]
    /**
     * Sets the current playback time to the time specified by the date object.
     * @paramLabel to
     */
    seek(to: CoreMedia.CMTime): void;
    /**
     * Sets the current playback time to the time specified by the date object.
     * @paramLabel to
     * @paramLabel toleranceBefore
     * @paramLabel toleranceAfter
     */
    seek(to: CoreMedia.CMTime, toleranceBefore: CoreMedia.CMTime, toleranceAfter: CoreMedia.CMTime): void;
    /**
     * Sets the current playback time to the time specified by the date object.
     * @paramLabel to
     */
    seek(to: Foundation.Date): Swift.Bool;
    /**
     * Returns the media selection option that's currently selected from the specified group. 
     * @paramLabel in
     */
    selectedMediaOption(_in: AVFoundation.AVMediaSelectionGroup): AVFoundation.AVMediaSelectionOption;
    /**
     * A Boolean value that indicates whether the player item automatically plays interstitial events according to server-side directives.
     */
    automaticallyHandlesInterstitialEvents: Swift.Bool
    /**
     * The template player item that initializes this instance.
     */
    template: AVFoundation.AVPlayerItem
    /**
     * Creates a player item with the specified asset and the asset keys to automatically load.
     * @paramLabel asset
     * @paramLabel automaticallyLoadedAssetKeys
     */
    constructor(asset: AVFoundation.AVAsset, automaticallyLoadedAssetKeys: AVFoundation.AVPartialAsyncProperty<AVFoundation.AVAsset>[]);
    /**
     * Sets the current playback time to the time specified by the date object.
     * @paramLabel to
     */
    seek(to: Foundation.Date): Swift.Bool;
}