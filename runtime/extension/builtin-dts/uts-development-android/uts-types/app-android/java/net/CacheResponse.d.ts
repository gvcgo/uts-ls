import Map from '../../java/util/Map';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class CacheResponse {
    public static class: Class<CacheResponse>;
    public constructor();
    public getBody(): InputStream;
    public getHeaders(): Map<any, any>;
}
