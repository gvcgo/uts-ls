import StableIdLookup from '../../../../androidx/recyclerview/widget/StableIdStorage/StableIdLookup';
import StableIdStorage from '../../../../androidx/recyclerview/widget/StableIdStorage';
import Class from '../../../../java/lang/Class';
export default class IsolatedStableIdStorage implements StableIdStorage {
    public static class: Class<IsolatedStableIdStorage>;
    public mNextStableId: number;
    public constructor();
    public obtainId(): number;
    public createStableIdLookup(): StableIdLookup;
}
