import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
import ResourcesProvider from '../../../../android/content/res/loader/ResourcesProvider';
export default class ResourcesLoader {
    public static class: Class<ResourcesLoader>;
    public constructor();
    public getProviders(): List<any>;
    public setProviders(param0: List<any>): void;
    public addProvider(param0: ResourcesProvider): void;
    public removeProvider(param0: ResourcesProvider): void;
    public clearProviders(): void;
}
