import Parcelable from '../../../../android/os/Parcelable';
import Executor from '../../../../java/util/concurrent/Executor';
import StateCallback from '../../../../android/hardware/camera2/CameraCaptureSession/StateCallback';
import Creator from '../../../../android/os/Parcelable/Creator';
import InputConfiguration from '../../../../android/hardware/camera2/params/InputConfiguration';
import Parcel from '../../../../android/os/Parcel';
import List from '../../../../java/util/List';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import CaptureRequest from '../../../../android/hardware/camera2/CaptureRequest';
export default class SessionConfiguration implements Parcelable {
    public static class: Class<SessionConfiguration>;
    public static CREATOR: Creator<any>;
    public static SESSION_REGULAR: number;
    public static SESSION_HIGH_SPEED: number;
    public constructor(param0: number, param1: List<any>, param2: Executor, param3: StateCallback);
    public equals(param0: Object): boolean;
    public getInputConfiguration(): InputConfiguration;
    public setSessionParameters(param0: CaptureRequest): void;
    public describeContents(): number;
    public getStateCallback(): StateCallback;
    public getExecutor(): Executor;
    public getSessionType(): number;
    public getSessionParameters(): CaptureRequest;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getOutputConfigurations(): List<any>;
    public setInputConfiguration(param0: InputConfiguration): void;
    public hashCode(): number;
}
