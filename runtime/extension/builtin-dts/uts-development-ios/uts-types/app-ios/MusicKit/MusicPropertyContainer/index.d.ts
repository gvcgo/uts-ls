import * as MusicKit from 'MusicKit';

export interface MusicPropertyContainer{
    /**
     * Loads a new instance of the music item that includes
 
the specified properties.
     * @paramLabel _
     */
    with<MusicPropertyContainer>(param1: MusicKit.PartialMusicAsyncProperty<MusicPropertyContainer>[]): MusicPropertyContainer;
    /**
     * Loads a new instance of the music item that includes
 
the specified properties.
     * @paramLabel _
     * @paramLabel preferredSource
     */
    with<MusicPropertyContainer>(param1: MusicKit.PartialMusicAsyncProperty<MusicPropertyContainer>[], preferredSource: MusicKit.MusicPropertySource): MusicPropertyContainer;
    /**
     * Loads a new instance of the music item that includes
 
the specified properties.
     * @paramLabel _
     * @paramLabel preferredSource
     */
    with<MusicPropertyContainer>(param1: MusicKit.PartialMusicAsyncProperty<MusicPropertyContainer>[], preferredSource: MusicKit.MusicPropertySource): MusicPropertyContainer;
    /**
     * Loads a new instance of the music item that includes
 
the specified properties.
     * @paramLabel _
     */
    with<MusicPropertyContainer>(param1: MusicKit.PartialMusicAsyncProperty<MusicPropertyContainer>[]): MusicPropertyContainer;
}