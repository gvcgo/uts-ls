export * from "./Item"

import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export namespace MusicPlayer{
    export namespace Queue{
        /**
         * An entry for the playback queue of the music player.
         */
        export class Entry{
            /**
             * Creates an entry of the playback queue with
 
a playable music item, and optional start and end times.
             * @paramLabel _
             * @paramLabel startTime
             * @paramLabel endTime
             */
            constructor(param1: MusicKit.PlayableMusicItem, startTime: Swift.Double, endTime: Swift.Double);
            /**
             * The stable identity of the entity associated with this instance.
             */
            id: Swift.String
            /**
             * The title of this entry of the playback queue.
             */
            title: Swift.String
            /**
             * The subtitle of this entry of the playback queue.
             */
            subtitle: Swift.String
            /**
             * The artwork of this entry of the playback queue.
             */
            artwork: MusicKit.Artwork
            /**
             * A music item that corresponds to this entry of the playback queue,
 
such as a song or a music video.
             */
            item: MusicKit.MusicPlayer.Queue.Entry.Item
            /**
             * A music item that corresponds to a recently inserted entry
 
in the playback queue that has underlying items the music player
 
still needs to resolve.
             */
            transientItem: MusicKit.PlayableMusicItem
            /**
             * A Boolean value that indicates whether this entry of the playback
 
queue has a transient music item.
             */
            isTransient: Swift.Bool
            /**
             * An optional start time for this entry of the playback queue.
             */
            startTime: Swift.Double
            /**
             * An optional end time for this entry of the playback queue.
             */
            endTime: Swift.Double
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
        }
    }
}