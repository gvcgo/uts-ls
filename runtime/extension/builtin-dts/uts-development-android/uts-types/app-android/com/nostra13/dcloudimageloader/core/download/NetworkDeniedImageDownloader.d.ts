import ImageDownloader from '../../../../../com/nostra13/dcloudimageloader/core/download/ImageDownloader';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import InputStream from '../../../../../java/io/InputStream';
export default class NetworkDeniedImageDownloader implements ImageDownloader {
    public static class: Class<NetworkDeniedImageDownloader>;
    public constructor(param0: ImageDownloader);
    public getStream(param0: string, param1: Object): InputStream;
}
