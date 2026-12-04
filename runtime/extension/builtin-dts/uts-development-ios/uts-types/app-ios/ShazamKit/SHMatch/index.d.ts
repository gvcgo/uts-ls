import * as ObjectiveC from 'ObjectiveC';
import * as ShazamKit from 'ShazamKit';

/**
 * An object that represents the catalog media items that match a query.
 */
export class SHMatch extends ObjectiveC.NSObject{
    /**
     * An array of the media items in the catalog that match the query signature, in order of the quality of the match.
     */
    mediaItems: ShazamKit.SHMatchedMediaItem[]
    /**
     * The query signature for the match.
     */
    querySignature: ShazamKit.SHSignature
}