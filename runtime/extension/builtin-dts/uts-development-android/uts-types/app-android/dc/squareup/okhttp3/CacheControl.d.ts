import Headers from '../../../dc/squareup/okhttp3/Headers';
import Class from '../../../java/lang/Class';
import Builder from '../../../dc/squareup/okhttp3/CacheControl/Builder';
export default class CacheControl {
    public static class: Class<CacheControl>;
    public headerValue: string;
    public static FORCE_NETWORK: CacheControl;
    public static FORCE_CACHE: CacheControl;
    static Builder: typeof Builder;
    public constructor(param0: Builder);
    public maxStaleSeconds(): number;
    public toString(): string;
    public isPrivate(): boolean;
    public isPublic(): boolean;
    public minFreshSeconds(): number;
    public noCache(): boolean;
    public mustRevalidate(): boolean;
    public immutable(): boolean;
    public onlyIfCached(): boolean;
    public noStore(): boolean;
    public maxAgeSeconds(): number;
    public sMaxAgeSeconds(): number;
    public noTransform(): boolean;
    public static parse(param0: Headers): CacheControl;
}
