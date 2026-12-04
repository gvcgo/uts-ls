export * from "./Queue"

import * as MusicKit from 'MusicKit';

/**
 * An object your app uses to play music in a way that doesn’t affect
 
the Music app’s state.
 */
export class ApplicationMusicPlayer extends MusicKit.MusicPlayer{
    /**
     * The shared application music player, which plays music
 
specifically for your app.
     */
    static shared: MusicKit.ApplicationMusicPlayer
    /**
     * The playback queue for the application music player.
     */
    queue: MusicKit.ApplicationMusicPlayer.Queue
}