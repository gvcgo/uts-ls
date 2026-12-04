import * as Combine from 'Combine';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export namespace MusicPlayer{
    /**
     * An object that exposes the observable properties of a music player.
     */
    export class State{
        playbackStatus: MusicKit.MusicPlayer.PlaybackStatus
        playbackRate: Swift.Float
        repeatMode: MusicKit.MusicPlayer.RepeatMode
        shuffleMode: MusicKit.MusicPlayer.ShuffleMode
        audioVariant: MusicKit.AudioVariant
        objectWillChange: Combine.AnyPublisher<void, Swift.Never>
    }
}