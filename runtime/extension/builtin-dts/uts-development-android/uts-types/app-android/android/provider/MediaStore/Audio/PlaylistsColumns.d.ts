import MediaColumns from '../../../../android/provider/MediaStore/MediaColumns';
import Class from '../../../../java/lang/Class';
export default interface PlaylistsColumns extends MediaColumns {
    static DATE_MODIFIED: string;
    static DATA: string;
    static DATE_ADDED: string;
    static NAME: string;
}
