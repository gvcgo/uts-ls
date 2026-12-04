import { Scheme } from '../../../../../com/nostra13/dcloudimageloader/core/download/ImageDownloader/Scheme';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import InputStream from '../../../../../java/io/InputStream';
export default interface ImageDownloader {
    static Scheme: typeof Scheme;
    getStream(param0: string, param1: Object): InputStream;
}
