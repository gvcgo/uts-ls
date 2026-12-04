export * from "./Status"

import * as MusicKit from 'MusicKit';

/**
 * A type that allows you to request the user’s informed consent
 
for your app to access their music data.
 */
export class MusicAuthorization{
    /**
     * The authorization status the user sets for accessing MusicKit.
     */
    static currentStatus: MusicKit.MusicAuthorization.Status
    /**
     * Asks the user for permission for the current app to access MusicKit.
     */
    static request(): MusicKit.MusicAuthorization.Status;
}