import { TimeUnit } from '../../../../java/util/concurrent/TimeUnit';
import CacheControl from '../../../../dc/squareup/okhttp3/CacheControl';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public immutable: boolean;
    public onlyIfCached: boolean;
    public maxAgeSeconds: number;
    public maxStaleSeconds: number;
    public minFreshSeconds: number;
    public noTransform: boolean;
    public noCache: boolean;
    public noStore: boolean;
    public constructor();
    public noTransform(): Builder;
    public build(): CacheControl;
    public noStore(): Builder;
    public noCache(): Builder;
    public maxAge(param0: number, param1: TimeUnit): Builder;
    public minFresh(param0: number, param1: TimeUnit): Builder;
    public onlyIfCached(): Builder;
    public immutable(): Builder;
    public maxStale(param0: number, param1: TimeUnit): Builder;
}
