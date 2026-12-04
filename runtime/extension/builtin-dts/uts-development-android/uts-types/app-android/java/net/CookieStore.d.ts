import HttpCookie from '../../java/net/HttpCookie';
import List from '../../java/util/List';
import Class from '../../java/lang/Class';
import URI from '../../java/net/URI';
export default interface CookieStore {
    getCookies(): List<any>;
    getURIs(): List<any>;
    removeAll(): boolean;
    remove(param0: URI, param1: HttpCookie): boolean;
    get(param0: URI): List<any>;
    add(param0: URI, param1: HttpCookie): void;
}
