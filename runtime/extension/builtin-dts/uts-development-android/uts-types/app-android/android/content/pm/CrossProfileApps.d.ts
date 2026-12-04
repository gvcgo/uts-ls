import Bundle from '../../../android/os/Bundle';
import CharSequence from '../../../java/lang/CharSequence';
import ComponentName from '../../../android/content/ComponentName';
import Intent from '../../../android/content/Intent';
import Drawable from '../../../android/graphics/drawable/Drawable';
import List from '../../../java/util/List';
import UserHandle from '../../../android/os/UserHandle';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
export default class CrossProfileApps {
    public static class: Class<CrossProfileApps>;
    public static ACTION_CAN_INTERACT_ACROSS_PROFILES_CHANGED: string;
    public constructor();
    public startActivity(param0: Intent, param1: UserHandle, param2: Activity): void;
    public startActivity(param0: Intent, param1: UserHandle, param2: Activity, param3: Bundle): void;
    public getTargetUserProfiles(): List<any>;
    public startMainActivity(param0: ComponentName, param1: UserHandle): void;
    public getProfileSwitchingLabel(param0: UserHandle): CharSequence;
    public canRequestInteractAcrossProfiles(): boolean;
    public canInteractAcrossProfiles(): boolean;
    public createRequestInteractAcrossProfilesIntent(): Intent;
    public getProfileSwitchingIconDrawable(param0: UserHandle): Drawable;
}
