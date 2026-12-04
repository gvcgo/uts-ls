import Bundle from '../../../android/os/Bundle';
import Fragment from '../../../androidx/fragment/app/Fragment';
import Class from '../../../java/lang/Class';
export default class FragmentViewLifecycleOwner implements androidx.lifecycle.HasDefaultViewModelProviderFactory, androidx.savedstate.SavedStateRegistryOwner, androidx.lifecycle.ViewModelStoreOwner {
    public static class: Class<FragmentViewLifecycleOwner>;
    public constructor(param0: Fragment, param1: androidx.lifecycle.ViewModelStore);
    public performRestore(param0: Bundle): void;
    public isInitialized(): boolean;
    public initialize(): void;
    public setCurrentState(param0: androidx.lifecycle.Lifecycle.State): void;
    public handleLifecycleEvent(param0: androidx.lifecycle.Lifecycle.Event): void;
    public getViewModelStore(): androidx.lifecycle.ViewModelStore;
    public getLifecycle(): androidx.lifecycle.Lifecycle;
    public getDefaultViewModelProviderFactory(): androidx.lifecycle.ViewModelProvider.Factory;
    public getSavedStateRegistry(): androidx.savedstate.SavedStateRegistry;
    public performSave(param0: Bundle): void;
}
