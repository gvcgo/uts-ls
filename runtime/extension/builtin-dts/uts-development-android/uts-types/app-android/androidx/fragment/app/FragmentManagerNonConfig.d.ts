import Collection from '../../../java/util/Collection';
import Map from '../../../java/util/Map';
import Fragment from '../../../androidx/fragment/app/Fragment';
import Class from '../../../java/lang/Class';
export default class FragmentManagerNonConfig {
    public static class: Class<FragmentManagerNonConfig>;
    public constructor(param0: Collection<any>, param1: Map<any, any>, param2: Map<any, any>);
    public getViewModelStores(): Map<any, any>;
    public isRetaining(param0: Fragment): boolean;
    public getFragments(): Collection<any>;
    public getChildNonConfigs(): Map<any, any>;
}
