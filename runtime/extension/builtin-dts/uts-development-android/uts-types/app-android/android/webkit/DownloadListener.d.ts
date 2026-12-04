import Class from '../../java/lang/Class';
export default interface DownloadListener {
    onDownloadStart(param0: string, param1: string, param2: string, param3: string, param4: number): void;
}
