import ImageColumns from '../../../android/provider/MediaStore/Images/ImageColumns';
import Media from '../../../android/provider/MediaStore/Images/Media';
import Class from '../../../java/lang/Class';
import Thumbnails from '../../../android/provider/MediaStore/Images/Thumbnails';
export default class Images {
    public static class: Class<Images>;
    static Media: typeof Media;
    static Thumbnails: typeof Thumbnails;
    static ImageColumns: typeof ImageColumns;
    public constructor();
}
