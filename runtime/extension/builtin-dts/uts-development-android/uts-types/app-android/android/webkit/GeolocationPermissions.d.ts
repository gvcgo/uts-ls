import ValueCallback from '../../android/webkit/ValueCallback';
import Class from '../../java/lang/Class';
import Callback from '../../android/webkit/GeolocationPermissions/Callback';
export default class GeolocationPermissions {
    public static class: Class<GeolocationPermissions>;
    static Callback: typeof Callback;
    public constructor();
    public getOrigins(param0: ValueCallback<any>): void;
    public clear(param0: string): void;
    public getAllowed(param0: string, param1: ValueCallback<any>): void;
    public allow(param0: string): void;
    public clearAll(): void;
    public static getInstance(): GeolocationPermissions;
}
