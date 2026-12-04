import MediaColumns from '../../../../android/provider/MediaStore/MediaColumns';
import Class from '../../../../java/lang/Class';
export default interface ImageColumns extends MediaColumns {
    static EXPOSURE_TIME: string;
    static F_NUMBER: string;
    static LONGITUDE: string;
    static PICASA_ID: string;
    static MINI_THUMB_MAGIC: string;
    static DESCRIPTION: string;
    static ISO: string;
    static IS_PRIVATE: string;
    static LATITUDE: string;
    static SCENE_CAPTURE_TYPE: string;
}
