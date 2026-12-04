import Map from '../../java/util/Map';
import Uri from '../../android/net/Uri';
import Class from '../../java/lang/Class';
export default interface WebResourceRequest {
    hasGesture(): boolean;
    getUrl(): Uri;
    isRedirect(): boolean;
    getMethod(): string;
    isForMainFrame(): boolean;
    getRequestHeaders(): Map<any, any>;
}
