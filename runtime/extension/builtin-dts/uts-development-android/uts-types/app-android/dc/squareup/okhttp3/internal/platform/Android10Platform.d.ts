import List from '../../../../../java/util/List';
import AndroidPlatform from '../../../../../dc/squareup/okhttp3/internal/platform/AndroidPlatform';
import SSLSocket from '../../../../../javax/net/ssl/SSLSocket';
import Class from '../../../../../java/lang/Class';
import Platform from '../../../../../dc/squareup/okhttp3/internal/platform/Platform';
export default class Android10Platform extends AndroidPlatform {
    public static class: Class<Android10Platform>;
    public constructor(param0: Class<any>);
    public getSelectedProtocol(param0: SSLSocket): string;
    public configureTlsExtensions(param0: SSLSocket, param1: string, param2: List<any>): void;
    public static buildIfSupported(): Platform;
}
