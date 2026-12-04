import ActivityResultRegistry from '../../../androidx/activity/result/ActivityResultRegistry';
import Class from '../../../java/lang/Class';
export default interface ActivityResultRegistryOwner {
    getActivityResultRegistry(): ActivityResultRegistry;
}
