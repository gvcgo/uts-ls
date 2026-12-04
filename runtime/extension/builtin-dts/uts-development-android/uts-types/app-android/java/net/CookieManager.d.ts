import CookiePolicy from '../../java/net/CookiePolicy';
import CookieStore from '../../java/net/CookieStore';
import CookieHandler from '../../java/net/CookieHandler';
import Map from '../../java/util/Map';
import Class from '../../java/lang/Class';
import URI from '../../java/net/URI';
export default class CookieManager extends CookieHandler {
    public static class: Class<CookieManager>;
    public constructor();
    public constructor(param0: CookieStore, param1: CookiePolicy);
    public put(param0: URI, param1: Map<any, any>): void;
    public getCookieStore(): CookieStore;
    public get(param0: URI, param1: Map<any, any>): Map<any, any>;
    public setCookiePolicy(param0: CookiePolicy): void;
}
