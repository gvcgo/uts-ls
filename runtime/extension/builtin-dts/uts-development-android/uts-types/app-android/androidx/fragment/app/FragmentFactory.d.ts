import Fragment from '../../../androidx/fragment/app/Fragment';
import Class from '../../../java/lang/Class';
import ClassLoader from '../../../java/lang/ClassLoader';
import SimpleArrayMap from '../../../androidx/collection/SimpleArrayMap';
export default class FragmentFactory {
    public static class: Class<FragmentFactory>;
    public constructor();
    public instantiate(param0: ClassLoader, param1: string): Fragment;
    public static isFragmentClass(param0: ClassLoader, param1: string): boolean;
    public static loadFragmentClass(param0: ClassLoader, param1: string): Class<any>;
}
