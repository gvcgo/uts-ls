import Context from '../../../../android/content/Context';
import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../java/lang/Class';
export default class ClassLoaderAdapter {
    public static class: Class<ClassLoaderAdapter>;
    public constructor();
    public getModuleClass(param0: string, param1: string, param2: Context): Class<any>;
    public getComponentClass(param0: string, param1: string, param2: WXSDKInstance): Class<any>;
}
