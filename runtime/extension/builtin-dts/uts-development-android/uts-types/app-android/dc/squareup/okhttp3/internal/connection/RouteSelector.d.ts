import HttpUrl from '../../../../../dc/squareup/okhttp3/HttpUrl';
import RouteDatabase from '../../../../../dc/squareup/okhttp3/internal/connection/RouteDatabase';
import Address from '../../../../../dc/squareup/okhttp3/Address';
import Selection from '../../../../../dc/squareup/okhttp3/internal/connection/RouteSelector/Selection';
import IOException from '../../../../../java/io/IOException';
import InetSocketAddress from '../../../../../java/net/InetSocketAddress';
import List from '../../../../../java/util/List';
import Call from '../../../../../dc/squareup/okhttp3/Call';
import Route from '../../../../../dc/squareup/okhttp3/Route';
import Proxy from '../../../../../java/net/Proxy';
import Class from '../../../../../java/lang/Class';
import EventListener from '../../../../../dc/squareup/okhttp3/EventListener';
export default class RouteSelector {
    public static class: Class<RouteSelector>;
    static Selection: typeof Selection;
    public constructor(param0: Address, param1: RouteDatabase, param2: Call, param3: EventListener);
    public hasNext(): boolean;
    public connectFailed(param0: Route, param1: IOException): void;
    public next(): Selection;
    public static getHostString(param0: InetSocketAddress): string;
}
