import MediaDrm from '../../../android/media/MediaDrm';
import Class from '../../../java/lang/Class';
export default interface OnEventListener {
    onEvent(param0: MediaDrm, param1: number[], param2: number, param3: number, param4: number[]): void;
}
