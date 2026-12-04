import Action from '../../android/drm/DrmStore/Action';
import RightsStatus from '../../android/drm/DrmStore/RightsStatus';
import Playback from '../../android/drm/DrmStore/Playback';
import ConstraintsColumns from '../../android/drm/DrmStore/ConstraintsColumns';
import DrmObjectType from '../../android/drm/DrmStore/DrmObjectType';
import Class from '../../java/lang/Class';
export default class DrmStore {
    public static class: Class<DrmStore>;
    static Action: typeof Action;
    static ConstraintsColumns: typeof ConstraintsColumns;
    static Playback: typeof Playback;
    static DrmObjectType: typeof DrmObjectType;
    static RightsStatus: typeof RightsStatus;
    public constructor();
}
