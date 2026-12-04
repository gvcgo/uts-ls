import List from '../../../../java/util/List';
import Executor from '../../../../java/util/concurrent/Executor';
import Class from '../../../../java/lang/Class';
import StateCallback from '../../../../android/hardware/camera2/CameraExtensionSession/StateCallback';
export default class ExtensionSessionConfiguration {
    public static class: Class<ExtensionSessionConfiguration>;
    public constructor(param0: number, param1: List<any>, param2: Executor, param3: StateCallback);
    public getExecutor(): Executor;
    public getOutputConfigurations(): List<any>;
    public getStateCallback(): StateCallback;
    public getExtension(): number;
}
