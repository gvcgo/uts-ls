import NoStableIdStorage from '../../../androidx/recyclerview/widget/StableIdStorage/NoStableIdStorage';
import StableIdLookup from '../../../androidx/recyclerview/widget/StableIdStorage/StableIdLookup';
import SharedPoolStableIdStorage from '../../../androidx/recyclerview/widget/StableIdStorage/SharedPoolStableIdStorage';
import IsolatedStableIdStorage from '../../../androidx/recyclerview/widget/StableIdStorage/IsolatedStableIdStorage';
import Class from '../../../java/lang/Class';
export default interface StableIdStorage {
    static SharedPoolStableIdStorage: typeof SharedPoolStableIdStorage;
    static StableIdLookup: typeof StableIdLookup;
    static IsolatedStableIdStorage: typeof IsolatedStableIdStorage;
    static NoStableIdStorage: typeof NoStableIdStorage;
    createStableIdLookup(): StableIdLookup;
}
