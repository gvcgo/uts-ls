import DownloadDBController from '../../../../../com/dcloud/android/downloader/db/DownloadDBController';
import Class from '../../../../../java/lang/Class';
export default class Config {
    public static class: Class<Config>;
    public constructor();
    public getDownloadDBController(): DownloadDBController;
    public getMethod(): string;
    public getConnectTimeout(): number;
    public getEachDownloadThread(): number;
    public setConnectTimeout(param0: number): void;
    public setDatabaseVersion(param0: number): void;
    public setReadTimeout(param0: number): void;
    public setDownloadDBController(param0: DownloadDBController): void;
    public getDatabaseVersion(): number;
    public getReadTimeout(): number;
    public setRetryDownloadCount(param0: number): void;
    public setDownloadThread(param0: number): void;
    public getRetryDownloadCount(): number;
    public getDatabaseName(): string;
    public setEachDownloadThread(param0: number): void;
    public getDownloadThread(): number;
    public setDatabaseName(param0: string): void;
}
