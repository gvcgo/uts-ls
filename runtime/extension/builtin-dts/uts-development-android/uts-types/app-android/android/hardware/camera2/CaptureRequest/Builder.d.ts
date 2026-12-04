import Surface from '../../../../android/view/Surface';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import CaptureRequest from '../../../../android/hardware/camera2/CaptureRequest';
import Key from '../../../../android/hardware/camera2/CaptureRequest/Key';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public removeTarget(param0: Surface): void;
    public getPhysicalCameraKey<T>(param0: Key<any>, param1: string): Object;
    public addTarget(param0: Surface): void;
    public setPhysicalCameraKey<T>(param0: Key<any>, param1: Object, param2: string): Builder;
    public build(): CaptureRequest;
    public setTag(param0: Object): void;
    public get<T>(param0: Key<any>): Object;
    public set<T>(param0: Key<any>, param1: Object): void;
}
