import HttpURLConnection from '../../../../../java/net/HttpURLConnection';
import Context from '../../../../../android/content/Context';
import HttpsURLConnection from '../../../../../javax/net/ssl/HttpsURLConnection';
import ImageDownloader from '../../../../../com/nostra13/dcloudimageloader/core/download/ImageDownloader';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import HostnameVerifier from '../../../../../javax/net/ssl/HostnameVerifier';
import InputStream from '../../../../../java/io/InputStream';
export default class BaseImageDownloader implements ImageDownloader {
    public static class: Class<BaseImageDownloader>;
    protected context: Context;
    protected connectTimeout: number;
    protected readTimeout: number;
    public static DEFAULT_HTTP_READ_TIMEOUT: number;
    protected static BUFFER_SIZE: number;
    protected static ALLOWED_URI_CHARS: string;
    public static DEFAULT_HTTP_CONNECT_TIMEOUT: number;
    protected static MAX_REDIRECT_COUNT: number;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: number, param2: number);
    public getStream(param0: string, param1: Object): InputStream;
    protected getStreamFromContent(param0: string, param1: Object): InputStream;
    protected getStreamFromAssets(param0: string, param1: Object): InputStream;
    protected getStreamFromNetwork(param0: string, param1: Object): InputStream;
    protected createConnection(param0: string, param1: Object): HttpURLConnection;
    protected getStreamFromFile(param0: string, param1: Object): InputStream;
    protected getStreamFromOtherSource(param0: string, param1: Object): InputStream;
    protected getStreamFromDrawable(param0: string, param1: Object): InputStream;
}
