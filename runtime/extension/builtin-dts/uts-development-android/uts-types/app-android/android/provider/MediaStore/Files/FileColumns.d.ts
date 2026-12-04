import MediaColumns from '../../../../android/provider/MediaStore/MediaColumns';
import Class from '../../../../java/lang/Class';
export default interface FileColumns extends MediaColumns {
    static MEDIA_TYPE_DOCUMENT: number;
    static MEDIA_TYPE_NONE: number;
    static MIME_TYPE: string;
    static MEDIA_TYPE_IMAGE: number;
    static PARENT: string;
    static MEDIA_TYPE: string;
    static MEDIA_TYPE_AUDIO: number;
    static MEDIA_TYPE_PLAYLIST: number;
    static MEDIA_TYPE_VIDEO: number;
    static MEDIA_TYPE_SUBTITLE: number;
}
