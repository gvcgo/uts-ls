import FragmentManagerNonConfig from '../../../androidx/fragment/app/FragmentManagerNonConfig';
import Collection from '../../../java/util/Collection';
import HashMap from '../../../java/util/HashMap';
import Fragment from '../../../androidx/fragment/app/Fragment';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class FragmentManagerViewModel extends androidx.lifecycle.ViewModel {
    public static class: Class<FragmentManagerViewModel>;
    public constructor(param0: boolean);
    public toString(): string;
    public addRetainedFragment(param0: Fragment): void;
    public removeRetainedFragment(param0: Fragment): void;
    public restoreFromSnapshot(param0: FragmentManagerNonConfig): void;
    public getViewModelStore(param0: Fragment): androidx.lifecycle.ViewModelStore;
    public getRetainedFragments(): Collection<any>;
    public getChildNonConfig(param0: Fragment): FragmentManagerViewModel;
    public clearNonConfigState(param0: Fragment): void;
    public findRetainedFragmentByWho(param0: string): Fragment;
    public hashCode(): number;
    public shouldDestroy(param0: Fragment): boolean;
    public equals(param0: Object): boolean;
    public setIsStateSaved(param0: boolean): void;
    public isCleared(): boolean;
    public getSnapshot(): FragmentManagerNonConfig;
    protected onCleared(): void;
    public static getInstance(param0: androidx.lifecycle.ViewModelStore): FragmentManagerViewModel;
}
