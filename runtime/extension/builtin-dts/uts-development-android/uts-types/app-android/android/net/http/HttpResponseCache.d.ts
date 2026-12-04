import ResponseCache from '../../../java/net/ResponseCache';
import File from '../../../java/io/File';
import CacheResponse from '../../../java/net/CacheResponse';
import CacheRequest from '../../../java/net/CacheRequest';
import URLConnection from '../../../java/net/URLConnection';
import Map from '../../../java/util/Map';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
import URI from '../../../java/net/URI';
export default class HttpResponseCache extends ResponseCache implements Closeable {
    public static class: Class<HttpResponseCache>;
    public getRequestCount(): number;
    public flush(): void;
    public put(param0: URI, param1: URLConnection): CacheRequest;
    public get(param0: URI, param1: string, param2: Map<any, any>): CacheResponse;
    public delete(): void;
    public maxSize(): number;
    public close(): void;
    public getHitCount(): number;
    public getNetworkCount(): number;
    public size(): number;
    public static getInstalled(): HttpResponseCache;
    public static install(param0: File, param1: number): HttpResponseCache;
}
