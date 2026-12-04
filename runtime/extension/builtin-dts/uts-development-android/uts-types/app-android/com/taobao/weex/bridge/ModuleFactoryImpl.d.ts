import ModuleFactory from '../../../../com/taobao/weex/bridge/ModuleFactory';
import Class from '../../../../java/lang/Class';
export default class ModuleFactoryImpl {
    public static class: Class<ModuleFactoryImpl>;
    public hasRigster: boolean;
    public mFactory: ModuleFactory<any>;
    public constructor(param0: ModuleFactory<any>);
    public constructor(param0: ModuleFactory<any>, param1: boolean);
}
