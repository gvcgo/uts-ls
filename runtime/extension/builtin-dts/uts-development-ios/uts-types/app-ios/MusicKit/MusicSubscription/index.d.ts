export * from "./Error"
export * from "./Updates"

import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';

/**
 * A representation of the current state of the user’s subscription
 
to Apple Music.
 */
export class MusicSubscription{
    /**
     * A capability that allows your app to play subscription content
 
using a music player.
     */
    canPlayCatalogContent: Swift.Bool
    /**
     * A capability that allows your app to present subscription offers
 
for Apple Music.
     */
    canBecomeSubscriber: Swift.Bool
    /**
     * A capability that allows your app to perform modifications to the
 
user’s iCloud Music Library.
     */
    hasCloudLibraryEnabled: Swift.Bool
    /**
     * The current state of the user’s subscription to Apple Music.
     */
    static current: MusicKit.MusicSubscription
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * An asynchronous sequence to use for observing updates to
 
the current state of the user’s subscription to Apple Music.
     */
    static subscriptionUpdates: MusicKit.MusicSubscription.Updates
}