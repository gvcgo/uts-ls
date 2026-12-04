import List from '../../../java/util/List';
import MediaDrm from '../../../android/media/MediaDrm';
import Class from '../../../java/lang/Class';
export default interface OnKeyStatusChangeListener {
    onKeyStatusChange(param0: MediaDrm, param1: number[], param2: List<any>, param3: boolean): void;
}
