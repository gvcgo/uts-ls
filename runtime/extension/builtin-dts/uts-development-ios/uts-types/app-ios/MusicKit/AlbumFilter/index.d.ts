import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface AlbumFilter{
    /**
     * The unique identifier for the album.
     */
    id: MusicKit.MusicItemID
    /**
     * The universal product code (UPC) for the album.
     */
    upc: Swift.String
}