import IInterface from '../../android/os/IInterface';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class RemoteCallbackList<E> {
    public static class: Class<RemoteCallbackList<any>>;
    public constructor();
    public finishBroadcast(): void;
    public getRegisteredCallbackItem(param0: number): IInterface;
    public getRegisteredCallbackCookie(param0: number): Object;
    public register(param0: IInterface): boolean;
    public getRegisteredCallbackCount(): number;
    public beginBroadcast(): number;
    public register(param0: IInterface, param1: Object): boolean;
    public onCallbackDied(param0: IInterface, param1: Object): void;
    public unregister(param0: IInterface): boolean;
    public getBroadcastItem(param0: number): IInterface;
    public kill(): void;
    public onCallbackDied(param0: IInterface): void;
    public getBroadcastCookie(param0: number): Object;
}
