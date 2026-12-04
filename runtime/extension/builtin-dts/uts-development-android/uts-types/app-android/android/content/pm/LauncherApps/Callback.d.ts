import List from '../../../../java/util/List';
import Bundle from '../../../../android/os/Bundle';
import UserHandle from '../../../../android/os/UserHandle';
import Class from '../../../../java/lang/Class';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onPackagesAvailable(param0: string[], param1: UserHandle, param2: boolean): void;
    public onPackageAdded(param0: string, param1: UserHandle): void;
    public onPackageRemoved(param0: string, param1: UserHandle): void;
    public onPackagesUnsuspended(param0: string[], param1: UserHandle): void;
    public onShortcutsChanged(param0: string, param1: List<any>, param2: UserHandle): void;
    public onPackageChanged(param0: string, param1: UserHandle): void;
    public onPackageLoadingProgressChanged(param0: string, param1: UserHandle, param2: number): void;
    public onPackagesSuspended(param0: string[], param1: UserHandle): void;
    public onPackagesUnavailable(param0: string[], param1: UserHandle, param2: boolean): void;
    public onPackagesSuspended(param0: string[], param1: UserHandle, param2: Bundle): void;
}
