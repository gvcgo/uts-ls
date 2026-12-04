export * from "./Item"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export namespace Playlist{
    /**
     * A music item that represents a playlist entry.
     */
    export class Entry{
        /**
         * The stable identity of the entity associated with this instance.
         */
        id: MusicKit.MusicItemID
        /**
         * The artwork of the playlist entry.
         */
        artwork: MusicKit.Artwork
        /**
         * The title of the album the playlist entry appears on.
         */
        albumTitle: Swift.String
        /**
         * The artist’s name.
         */
        artistName: Swift.String
        /**
         * The artist’s URL.
         */
        artistURL: Foundation.URL
        /**
         * The rating of the content.
         */
        contentRating: MusicKit.ContentRating
        /**
         * The duration of the playlist entry.
         */
        duration: Swift.Double
        /**
         * The editorial notes for the playlist entry.
         */
        editorialNotes: MusicKit.EditorialNotes
        /**
         * The names of the playlist entry’s associated genres.
         */
        genreNames: Swift.String[]
        /**
         * The date when the user last played the playlist entry on this device.
         */
        lastPlayedDate: Foundation.Date
        /**
         * The date when the user added the playlist entry to the library.
         */
        libraryAddedDate: Foundation.Date
        /**
         * The number of times the user played the playlist entry.
         */
        playCount: Swift.Int
        /**
         * The International Standard Recording Code (ISRC) for the playlist entry.
         */
        isrc: Swift.String
        /**
         * The item of the playlist entry.
         */
        item: MusicKit.Playlist.Entry.Item
        /**
         * The parameters to use to play the playlist entry.
         */
        playParameters: MusicKit.PlayParameters
        /**
         * The position of the playlist entry.
         */
        position: Swift.Int
        /**
         * The preview assets for the playlist entry.
         */
        previewAssets: MusicKit.PreviewAsset[]
        /**
         * The release date (or expected for pre-release) of the playlist entry.
         */
        releaseDate: Foundation.Date
        /**
         * The title of the playlist entry.
         */
        title: Swift.String
        /**
         * The URL for the playlist entry.
         */
        url: Foundation.URL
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
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        /**
         * Encodes this value into the given encoder.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * A textual representation of this instance.
         */
        description: Swift.String
        /**
         * A textual representation of this instance, suitable for debugging.
         */
        debugDescription: Swift.String
    }
}