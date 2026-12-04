import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../java/lang/Class';
export default interface IWXJscProcessManager {
    enableBackupThread(): boolean;
    enableBackUpThreadCache(): boolean;
    withException(param0: WXSDKInstance): boolean;
    rebootTimeout(): number;
    shouldReboot(): boolean;
}
