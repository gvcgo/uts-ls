export * from "./Entry"
export * from "./EntryInsertionPosition"

import * as Combine from 'Combine';
import * as Swift from 'Swift';
import * as S from 'S';
import * as MusicKit from 'MusicKit';

export namespace MusicPlayer{
    /**
     * A representation of the playback queue for a music player.
     */
    export class Queue{
        /**
         * Creates a playback queue with playable music items.
         * @paramLabel for
         * @paramLabel startingAt
         */
        constructor<S, PlayableMusicItemType = S.Element>(_for: S, startingAt: S.Element);
        /**
         * Creates a playback queue with playable music items.
         * @paramLabel _
         * @paramLabel startingAt
         */
        constructor<S>(param1: S, startingAt: S.Element);
        /**
         * The currently active entry in the playback queue.
         */
        currentEntry: MusicKit.MusicPlayer.Queue.Entry
        /**
         * Inserts an entry into the playback queue.
         * @paramLabel _
         * @paramLabel position
         */
        insert<S, PlayableMusicItemType = S.Element>(param1: S, position: MusicKit.MusicPlayer.Queue.EntryInsertionPosition): void;
        /**
         * Inserts an entry into the playback queue.
         * @paramLabel _
         * @paramLabel position
         */
        insert<S>(param1: S, position: MusicKit.MusicPlayer.Queue.EntryInsertionPosition): void;
        /**
         * Inserts an entry into the playback queue.
         * @paramLabel _
         * @paramLabel position
         */
        insert<PlayableMusicItemType>(param1: PlayableMusicItemType, position: MusicKit.MusicPlayer.Queue.EntryInsertionPosition): void;
        /**
         * Inserts an entry into the playback queue.
         * @paramLabel _
         * @paramLabel position
         */
        insert(param1: MusicKit.MusicPlayer.Queue.Entry, position: MusicKit.MusicPlayer.Queue.EntryInsertionPosition): void;
        /**
         * A publisher that emits before the object has changed.
         */
        objectWillChange: Combine.AnyPublisher<void, Swift.Never>
        /**
         * Creates a playback queue with playable music items.
         * @paramLabel arrayLiteral
         */
        constructor(arrayLiteral: MusicKit.PlayableMusicItem[]);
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
    }
}