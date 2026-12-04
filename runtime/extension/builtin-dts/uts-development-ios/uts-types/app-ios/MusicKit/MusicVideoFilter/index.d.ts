import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface MusicVideoFilter{
    /**
     * The unique identifier for the music video.
     */
    id: MusicKit.MusicItemID
    /**
     * The International Standard Recording Code (ISRC) for the music video.
     */
    isrc: Swift.String
}