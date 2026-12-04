import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface MusicItem<MusicItem> extends Sendable{
    /**
     * The unique identifier for the music item.
     */
    id: MusicKit.MusicItemID
    /**
     * Loads a new instance of the music item that includes
 
the specified properties.
     * @paramLabel _
     */
    with<MusicItem>(param1: MusicKit.PartialMusicAsyncProperty<MusicItem>[]): MusicItem;
    /**
     * Loads a new instance of the music item that includes
 
the specified properties.
     * @paramLabel _
     * @paramLabel preferredSource
     */
    with<MusicItem>(param1: MusicKit.PartialMusicAsyncProperty<MusicItem>[], preferredSource: MusicKit.MusicPropertySource): MusicItem;
    /**
     * Loads a new instance of the music item that includes
 
the specified properties.
     * @paramLabel _
     * @paramLabel preferredSource
     */
    with<MusicItem>(param1: MusicKit.PartialMusicAsyncProperty<MusicItem>[], preferredSource: MusicKit.MusicPropertySource): MusicItem;
}