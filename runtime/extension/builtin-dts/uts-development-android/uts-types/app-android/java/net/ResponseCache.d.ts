import CacheResponse from '../../java/net/CacheResponse';
import CacheRequest from '../../java/net/CacheRequest';
import URLConnection from '../../java/net/URLConnection';
import Map from '../../java/util/Map';
import Class from '../../java/lang/Class';
import URI from '../../java/net/URI';
export default class ResponseCache {
    public static class: Class<ResponseCache>;
    public constructor();
    public put(param0: URI, param1: URLConnection): CacheRequest;
    public get(param0: URI, param1: string, param2: Map<any, any>): CacheResponse;
    public static getDefault(): ResponseCache;
    public static setDefault(param0: ResponseCache): void;
}
