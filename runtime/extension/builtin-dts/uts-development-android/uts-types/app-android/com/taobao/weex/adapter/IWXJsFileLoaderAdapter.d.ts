import Class from '../../../../java/lang/Class';
export default interface IWXJsFileLoaderAdapter {
    loadJsFramework(): string;
    loadRaxApi(): string;
    loadJsFrameworkForSandBox(): string;
}
