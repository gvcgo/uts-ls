import * as MusicKit from 'MusicKit';

/**
 * An object your app uses to play music by controlling the Music app’s state.
 */
export class SystemMusicPlayer extends MusicKit.MusicPlayer{
    /**
     * The shared system music player, which controls the Music app’s state.
     */
    static shared: MusicKit.SystemMusicPlayer
    /**
     * The playback queue for the system music player.
     */
    queue: MusicKit.MusicPlayer.Queue
}