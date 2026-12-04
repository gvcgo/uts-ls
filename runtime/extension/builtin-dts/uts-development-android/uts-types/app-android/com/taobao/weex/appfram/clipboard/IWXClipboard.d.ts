import Class from '../../../../../java/lang/Class';
import JSCallback from '../../../../../com/taobao/weex/bridge/JSCallback';
export default interface IWXClipboard {
    getString(param0: JSCallback): void;
    setString(param0: string): void;
}
