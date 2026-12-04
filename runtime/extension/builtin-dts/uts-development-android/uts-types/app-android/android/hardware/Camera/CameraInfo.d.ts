import Class from '../../../java/lang/Class';
export default class CameraInfo {
    public static class: Class<CameraInfo>;
    public orientation: number;
    public canDisableShutterSound: boolean;
    public facing: number;
    public static CAMERA_FACING_FRONT: number;
    public static CAMERA_FACING_BACK: number;
    public constructor();
}
