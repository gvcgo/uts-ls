import Map from '../../java/util/Map';
import Class from '../../java/lang/Class';
import URI from '../../java/net/URI';
export default class CookieHandler {
    public static class: Class<CookieHandler>;
    public constructor();
    public put(param0: URI, param1: Map<any, any>): void;
    public get(param0: URI, param1: Map<any, any>): Map<any, any>;
    public static getDefault(): CookieHandler;
    public static setDefault(param0: CookieHandler): void;
}
