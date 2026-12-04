import DrmEvent from '../../../android/drm/DrmEvent';
import Class from '../../../java/lang/Class';
import DrmManagerClient from '../../../android/drm/DrmManagerClient';
export default interface OnEventListener {
    onEvent(param0: DrmManagerClient, param1: DrmEvent): void;
}
