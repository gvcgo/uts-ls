import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../java/lang/Class';
export default interface IDCVueBridgeAdapter {
    execSync(param0: WXSDKInstance, param1: string, param2: string): string;
    exec(param0: WXSDKInstance, param1: string, param2: string): void;
}
