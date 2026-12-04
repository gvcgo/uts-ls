import * as MusicKit from 'MusicKit';

export interface PlayableMusicItem<PlayableMusicItem> extends MusicItem, Sendable{
    /**
     * The parameters to use to play the music item.
     */
    playParameters: MusicKit.PlayParameters
}