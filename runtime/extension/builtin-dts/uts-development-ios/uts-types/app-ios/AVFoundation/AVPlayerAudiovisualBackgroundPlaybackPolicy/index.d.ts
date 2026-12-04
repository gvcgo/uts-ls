/**
 * Policies that describe playback behavior when an app transitions to the background while playing video.
 */
export enum AVPlayerAudiovisualBackgroundPlaybackPolicy{
    automatic,
    pauses,
    continuesIfPossible,
}