import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface SongFilter{
    /**
     * The unique identifier for the song.
     */
    id: MusicKit.MusicItemID
    /**
     * The International Standard Recording Code (ISRC) for the song.
     */
    isrc: Swift.String
}